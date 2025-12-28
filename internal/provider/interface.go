package provider

import "github.com/thegenem0/fantom/pkg/shared"

// Provider is the interface that all provider implementations must satisfy
// This allows for multiple transport types (net/rpc, gRPC, etc.)
type Provider interface {
	// GetMetadata returns the provider's metadata
	GetMetadata() (*shared.Metadata, error)

	// Execute runs the provider with the given parameters
	Execute(params map[string]any) (*shared.ExecuteResponse, error)

	// Close cleans up any resources
	Close() error
}

// ProviderFactory creates provider instances
// This abstraction allows different provider types (net/rpc, gRPC, etc.)
type ProviderFactory interface {
	// Create creates a new provider instance from a binary path
	Create(path string) (Provider, error)

	// Type returns the provider type (e.g., "netrpc", "grpc")
	Type() string
}
