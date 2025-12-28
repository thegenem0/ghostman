package main

import (
	"context"
	"fmt"
	"os"

	"github.com/thegenem0/fantom/internal/environment"
	"github.com/thegenem0/fantom/internal/provider"
	"github.com/thegenem0/fantom/internal/validation"
	"github.com/thegenem0/fantom/pkg/shared"
)

type App struct {
	ctx             context.Context
	providerManager *provider.Manager
	envManager      *environment.Manager
	validator       *validation.Validator
	currentEnv      *environment.Environment
	initialized     bool
}

func NewApp() *App {
	return &App{
		validator: validation.NewValidator(),
	}
}

func (a *App) startup(ctx context.Context) {
	a.ctx = ctx

	providerDir := os.ExpandEnv("$HOME/.fantom/providers")
	envDir := os.ExpandEnv("$HOME/.fantom/environments")

	os.MkdirAll(providerDir, 0755)
	os.MkdirAll(envDir, 0755)

	a.providerManager = provider.NewManager(providerDir,
		&provider.NetRPCProviderFactory{},
	)
	a.envManager = environment.NewManager(envDir)
}

func (a *App) shutdown(ctx context.Context) {
	if a.providerManager != nil {
		a.providerManager.Close()
	}
}

func (a *App) Init() (map[string]any, error) {
	if a.initialized {
		return map[string]any{
			"status":    "initialized",
			"providers": a.providerManager.List(),
		}, nil
	}

	if err := a.envManager.Load(); err != nil {
		return nil, fmt.Errorf("failed to load environments: %w", err)
	}

	if err := a.providerManager.Discover(); err != nil {
		return nil, fmt.Errorf("failed to discover providers: %w", err)
	}

	a.initialized = true

	return map[string]any{
		"status":    "initialized",
		"providers": a.providerManager.List(),
	}, nil
}

// GetProviders returns list of available providers
func (a *App) GetProviders() ([]string, error) {
	if !a.initialized {
		return nil, fmt.Errorf("not initialized")
	}
	return a.providerManager.List(), nil
}

// GetMetadata returns metadata for a specific provider
func (a *App) GetMetadata(providerName string) (*shared.Metadata, error) {
	if !a.initialized {
		return nil, fmt.Errorf("not initialized")
	}
	return a.providerManager.GetMetadata(providerName)
}

// Execute executes a provider with given parameters
func (a *App) Execute(providerName string, params map[string]any) (*shared.ExecuteResponse, error) {
	if !a.initialized {
		return nil, fmt.Errorf("not initialized")
	}

	// Get provider metadata for validation
	metadata, err := a.providerManager.GetMetadata(providerName)
	if err != nil {
		return nil, err
	}

	// Substitute environment variables if env is set
	if a.currentEnv != nil {
		substituted, err := a.envManager.Substitute(params, a.currentEnv)
		if err != nil {
			return nil, fmt.Errorf("environment substitution failed: %w", err)
		}
		params = substituted.(map[string]interface{})
	}

	// Validate parameters against schema
	if metadata.Schema != nil && len(metadata.Schema) > 0 {
		if err := a.validator.Validate(params, metadata.Schema); err != nil {
			return nil, fmt.Errorf("validation failed: %w", err)
		}
	}

	// Execute the provider
	return a.providerManager.Execute(providerName, params)
}

// GetEnvironments returns list of available environments
func (a *App) GetEnvironments() ([]string, error) {
	if !a.initialized {
		return nil, fmt.Errorf("not initialized")
	}
	return a.envManager.List(), nil
}

// SetEnvironment sets the current environment
func (a *App) SetEnvironment(name string) error {
	if !a.initialized {
		return fmt.Errorf("not initialized")
	}

	env, err := a.envManager.Get(name)
	if err != nil {
		return err
	}

	a.currentEnv = env
	return nil
}

// GetCurrentEnvironment returns the current environment name
func (a *App) GetCurrentEnvironment() string {
	if a.currentEnv == nil {
		return ""
	}
	return a.currentEnv.Name
}
