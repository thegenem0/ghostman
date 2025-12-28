package main

import (
	"fmt"
	"io"
	"net/http"
	"strings"

	goplug "github.com/hashicorp/go-plugin"
	"github.com/thegenem0/fantom/provider"
	"github.com/thegenem0/fantom/shared"
)

// HTTPProvider implements the Provider interface for HTTP requests
type HTTPProvider struct{}

func (p *HTTPProvider) GetMetadata() (*shared.Metadata, error) {
	return &shared.Metadata{
		Name:        "http",
		Version:     "1.0.0",
		Description: "HTTP/HTTPS request provider",
		Schema: map[string]any{
			"type":     "object",
			"required": []any{"url", "method"},
			"properties": map[string]any{
				"url": map[string]any{
					"type":        "string",
					"description": "The URL to request",
				},
				"method": map[string]any{
					"type":        "string",
					"description": "HTTP method (GET, POST, PUT, DELETE, etc.)",
					"enum":        []any{"GET", "POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS"},
				},
				"headers": map[string]any{
					"type":        "object",
					"description": "HTTP headers to include",
				},
				"body": map[string]any{
					"type":        "string",
					"description": "Request body (for POST, PUT, PATCH)",
				},
			},
		},
	}, nil
}

func (p *HTTPProvider) Execute(params map[string]any) (*shared.ExecuteResponse, error) {
	// Extract parameters
	url, ok := params["url"].(string)
	if !ok {
		return nil, fmt.Errorf("url is required and must be a string")
	}

	method, ok := params["method"].(string)
	if !ok {
		return nil, fmt.Errorf("method is required and must be a string")
	}

	// Optional body
	var bodyReader io.Reader
	if body, ok := params["body"].(string); ok {
		bodyReader = strings.NewReader(body)
	}

	// Create request
	req, err := http.NewRequest(method, url, bodyReader)
	if err != nil {
		return &shared.ExecuteResponse{
			Status: "error",
			Error:  err.Error(),
		}, nil
	}

	// Add headers
	if headers, ok := params["headers"].(map[string]any); ok {
		for key, value := range headers {
			if strValue, ok := value.(string); ok {
				req.Header.Set(key, strValue)
			}
		}
	}

	// Execute request
	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		return &shared.ExecuteResponse{
			Status: "error",
			Error:  err.Error(),
		}, nil
	}
	defer resp.Body.Close()

	// Read response body
	bodyBytes, err := io.ReadAll(resp.Body)
	if err != nil {
		return &shared.ExecuteResponse{
			Status:     resp.Status,
			StatusCode: resp.StatusCode,
			Error:      fmt.Sprintf("failed to read response body: %v", err),
		}, nil
	}

	// Convert headers to map[string]string
	headers := make(map[string]string)
	for key, values := range resp.Header {
		if len(values) > 0 {
			headers[key] = values[0]
		}
	}

	return &shared.ExecuteResponse{
		Status:     resp.Status,
		StatusCode: resp.StatusCode,
		Headers:    headers,
		Body:       string(bodyBytes),
	}, nil
}

func (p *HTTPProvider) Close() error {
	return nil
}

func main() {
	goplug.Serve(&goplug.ServeConfig{
		HandshakeConfig: provider.HandshakeConfig,
		Plugins: map[string]goplug.Plugin{
			"provider": &provider.ProviderPlugin{Impl: &HTTPProvider{}},
		},
	})
}
