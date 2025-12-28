package shared

import (
	"os"
	"path/filepath"
)

// ExpandPath expands ~ to home directory
func ExpandPath(path string) (string, error) {
	if len(path) == 0 || path[0] != '~' {
		return path, nil
	}

	home, err := os.UserHomeDir()
	if err != nil {
		return "", err
	}

	return filepath.Join(home, path[1:]), nil
}

// DefaultProviderDir returns the default provider directory
func DefaultProviderDir() (string, error) {
	return ExpandPath("~/.fantom/providers")
}

// DefaultEnvironmentDir returns the default environment directory
func DefaultEnvironmentDir() (string, error) {
	return ExpandPath("~/.fantom/environments")
}
