package provider

import (
	"encoding/gob"
	"net/rpc"

	"github.com/hashicorp/go-plugin"
	"github.com/thegenem0/fantom/pkg/shared"
)

func init() {
	// Register types with gob for RPC encoding/decoding
	gob.Register(map[string]any{})
	gob.Register([]any{})
}

// HandshakeConfig is the handshake configuration for net/rpc providers
var HandshakeConfig = plugin.HandshakeConfig{
	ProtocolVersion:  1,
	MagicCookieKey:   "FANTOM_PLUGIN",
	MagicCookieValue: "fantom_v1",
}

// ProviderPlugin is the net/rpc plugin implementation
type ProviderPlugin struct {
	Impl Provider
}

// Server returns the RPC server for this plugin
func (p *ProviderPlugin) Server(*plugin.MuxBroker) (any, error) {
	return &ProviderRPCServer{Impl: p.Impl}, nil
}

// Client returns the RPC client for this plugin
func (p *ProviderPlugin) Client(b *plugin.MuxBroker, c *rpc.Client) (any, error) {
	return &ProviderRPCClient{client: c}, nil
}

// ProviderRPCClient is the client-side RPC implementation
type ProviderRPCClient struct {
	client *rpc.Client
}

func (c *ProviderRPCClient) GetMetadata() (*shared.Metadata, error) {
	var resp shared.Metadata
	err := c.client.Call("Plugin.GetMetadata", new(any), &resp)
	return &resp, err
}

func (c *ProviderRPCClient) Execute(params map[string]any) (*shared.ExecuteResponse, error) {
	var resp shared.ExecuteResponse
	err := c.client.Call("Plugin.Execute", params, &resp)
	return &resp, err
}

func (c *ProviderRPCClient) Close() error {
	return nil
}

// ProviderRPCServer is the server-side RPC implementation
type ProviderRPCServer struct {
	Impl Provider
}

func (s *ProviderRPCServer) GetMetadata(args any, resp *shared.Metadata) error {
	metadata, err := s.Impl.GetMetadata()
	if err != nil {
		return err
	}
	*resp = *metadata
	return nil
}

func (s *ProviderRPCServer) Execute(params map[string]any, resp *shared.ExecuteResponse) error {
	result, err := s.Impl.Execute(params)
	if err != nil {
		return err
	}
	*resp = *result
	return nil
}
