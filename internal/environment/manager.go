package environment

import (
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

// Environment represents an environment configuration
type Environment struct {
	Name      string
	Variables map[string]string
}

// Manager manages environment configurations
type Manager struct {
	dir          string
	environments map[string]*Environment
}

// NewManager creates a new environment manager
func NewManager(dir string) *Manager {
	return &Manager{
		dir:          dir,
		environments: make(map[string]*Environment),
	}
}

// Load loads all environment files from the directory
func (m *Manager) Load() error {
	if _, err := os.Stat(m.dir); os.IsNotExist(err) {
		// Directory doesn't exist, that's okay
		return nil
	}

	entries, err := os.ReadDir(m.dir)
	if err != nil {
		return fmt.Errorf("failed to read environment directory: %w", err)
	}

	for _, entry := range entries {
		if entry.IsDir() {
			continue
		}

		// Only load .yml and .yaml files
		name := entry.Name()
		if !strings.HasSuffix(name, ".yml") && !strings.HasSuffix(name, ".yaml") {
			continue
		}

		path := filepath.Join(m.dir, name)
		if err := m.loadFile(path); err != nil {
			return fmt.Errorf("failed to load %s: %w", name, err)
		}
	}

	return nil
}

func (m *Manager) loadFile(path string) error {
	data, err := os.ReadFile(path)
	if err != nil {
		return err
	}

	var variables map[string]string
	if err := yaml.Unmarshal(data, &variables); err != nil {
		return err
	}

	// Extract environment name from filename
	name := filepath.Base(path)
	name = strings.TrimSuffix(name, filepath.Ext(name))

	m.environments[name] = &Environment{
		Name:      name,
		Variables: variables,
	}

	return nil
}

// Get retrieves an environment by name
func (m *Manager) Get(name string) (*Environment, error) {
	env, ok := m.environments[name]
	if !ok {
		return nil, fmt.Errorf("environment not found: %s", name)
	}
	return env, nil
}

// List returns all available environment names
func (m *Manager) List() []string {
	names := make([]string, 0, len(m.environments))
	for name := range m.environments {
		names = append(names, name)
	}
	return names
}

// Substitute replaces {{VAR}} patterns in the input with environment variables
// Supports nested objects and arrays
func (m *Manager) Substitute(input any, env *Environment) (any, error) {
	if env == nil {
		return input, nil
	}

	switch v := input.(type) {
	case string:
		return m.substituteString(v, env.Variables)
	case map[string]any:
		result := make(map[string]any)
		for key, value := range v {
			substituted, err := m.Substitute(value, env)
			if err != nil {
				return nil, err
			}
			result[key] = substituted
		}
		return result, nil
	case []any:
		result := make([]any, len(v))
		for i, value := range v {
			substituted, err := m.Substitute(value, env)
			if err != nil {
				return nil, err
			}
			result[i] = substituted
		}
		return result, nil
	default:
		return input, nil
	}
}

var varPattern = regexp.MustCompile(`\{\{([A-Za-z0-9_]+)\}\}`)

func (m *Manager) substituteString(s string, vars map[string]string) (string, error) {
	var missingVars []string

	result := varPattern.ReplaceAllStringFunc(s, func(match string) string {
		varName := match[2 : len(match)-2] // Remove {{ and }}
		value, ok := vars[varName]
		if !ok {
			missingVars = append(missingVars, varName)
			return match
		}
		return value
	})

	if len(missingVars) > 0 {
		return "", fmt.Errorf("missing environment variables: %s", strings.Join(missingVars, ", "))
	}

	return result, nil
}
