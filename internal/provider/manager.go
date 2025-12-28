package provider

import (
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"sync"

	"github.com/thegenem0/fantom/pkg/shared"
)

// Manager manages provider lifecycle and discovery
type Manager struct {
	mu        sync.RWMutex
	providers map[string]Provider
	factory   ProviderFactory
	dir       string
}

// NewManager creates a new provider manager with the given factory
func NewManager(dir string, factory ProviderFactory) *Manager {
	return &Manager{
		providers: make(map[string]Provider),
		factory:   factory,
		dir:       dir,
	}
}

// Discover scans the provider directory and loads all providers
func (m *Manager) Discover() error {
	entries, err := os.ReadDir(m.dir)
	if err != nil {
		if os.IsNotExist(err) {
			return fmt.Errorf("provider directory does not exist: %s", m.dir)
		}
		return fmt.Errorf("failed to read provider directory: %w", err)
	}

	for _, entry := range entries {
		if entry.IsDir() {
			continue
		}

		// Only load executables
		info, err := entry.Info()
		if err != nil {
			continue
		}

		// Check if file is executable
		if info.Mode()&0111 == 0 {
			continue
		}

		path := filepath.Join(m.dir, entry.Name())
		if err := m.Load(path); err != nil {
			// Log error but continue with other providers
			fmt.Fprintf(os.Stderr, "Warning: failed to load provider %s: %v\n", entry.Name(), err)
		}
	}

	return nil
}

// Load loads a provider from the given path
func (m *Manager) Load(path string) error {
	provider, err := m.factory.Create(path)
	if err != nil {
		return fmt.Errorf("failed to create provider: %w", err)
	}

	metadata, err := provider.GetMetadata()
	if err != nil {
		provider.Close()
		return fmt.Errorf("failed to get metadata: %w", err)
	}

	m.mu.Lock()
	defer m.mu.Unlock()

	// Check if provider already exists
	if existing, ok := m.providers[metadata.Name]; ok {
		existing.Close()
	}

	m.providers[metadata.Name] = provider
	return nil
}

// Get retrieves a provider by name
func (m *Manager) Get(name string) (Provider, error) {
	m.mu.RLock()
	defer m.mu.RUnlock()

	provider, ok := m.providers[name]
	if !ok {
		return nil, fmt.Errorf("provider not found: %s", name)
	}

	return provider, nil
}

// List returns all loaded provider names
func (m *Manager) List() []string {
	m.mu.RLock()
	defer m.mu.RUnlock()

	names := make([]string, 0, len(m.providers))
	for name := range m.providers {
		names = append(names, name)
	}
	return names
}

// GetMetadata returns metadata for a specific provider
func (m *Manager) GetMetadata(name string) (*shared.Metadata, error) {
	provider, err := m.Get(name)
	if err != nil {
		return nil, err
	}

	return provider.GetMetadata()
}

// Execute runs a provider with the given parameters
func (m *Manager) Execute(name string, params map[string]any) (*shared.ExecuteResponse, error) {
	provider, err := m.Get(name)
	if err != nil {
		return nil, err
	}

	return provider.Execute(params)
}

// Close shuts down all providers
func (m *Manager) Close() error {
	m.mu.Lock()
	defer m.mu.Unlock()

	var errs []string
	for name, provider := range m.providers {
		if err := provider.Close(); err != nil {
			errs = append(errs, fmt.Sprintf("%s: %v", name, err))
		}
	}

	if len(errs) > 0 {
		return fmt.Errorf("errors closing providers: %s", strings.Join(errs, "; "))
	}

	return nil
}
