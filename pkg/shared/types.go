package shared

// ExecuteRequest represents a request to execute a provider
type ExecuteRequest struct {
	Provider string
	Params   map[string]any
}

// ExecuteResponse represents the response from a provider execution
type ExecuteResponse struct {
	Status     string
	StatusCode int
	Headers    map[string]string
	Body       string
	Error      string
}

// Metadata represents provider metadata
type Metadata struct {
	Name        string
	Version     string
	Description string
	Schema      map[string]any
}
