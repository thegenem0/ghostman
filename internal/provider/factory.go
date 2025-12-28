package provider

import (
	"fmt"
	"os/exec"

	"github.com/hashicorp/go-hclog"
	"github.com/hashicorp/go-plugin"
)

// NetRPCProviderFactory creates net/rpc based providers
type NetRPCProviderFactory struct{}

func (f *NetRPCProviderFactory) Create(path string) (Provider, error) {
	client := plugin.NewClient(&plugin.ClientConfig{
		HandshakeConfig: HandshakeConfig,
		Plugins: map[string]plugin.Plugin{
			"provider": &ProviderPlugin{},
		},
		Cmd:              exec.Command(path),
		AllowedProtocols: []plugin.Protocol{plugin.ProtocolNetRPC},
		Logger:           hclog.NewNullLogger(),
	})

	rpcClient, err := client.Client()
	if err != nil {
		client.Kill()
		return nil, fmt.Errorf("failed to get RPC client: %w", err)
	}

	raw, err := rpcClient.Dispense("provider")
	if err != nil {
		client.Kill()
		return nil, fmt.Errorf("failed to dispense plugin: %w", err)
	}

	provider, ok := raw.(Provider)
	if !ok {
		client.Kill()
		return nil, fmt.Errorf("plugin does not implement Provider interface")
	}

	return &managedProvider{
		Provider: provider,
		client:   client,
	}, nil
}

func (f *NetRPCProviderFactory) Type() string {
	return "netrpc"
}

// managedProvider wraps a provider with cleanup logic
type managedProvider struct {
	Provider
	client *plugin.Client
}

func (p *managedProvider) Close() error {
	if p.client != nil {
		p.client.Kill()
	}
	return nil
}
