# Fantom

Protocol-Agnostic Execution Engine - A modular, extensible system for executing protocol-specific operations through a unified interface.

## Repository Structure

This is a C-style monorepo containing the core implementation and contributed extensions.

```
fantom/
├── src/                    # Core implementation (Go)
│   ├── cmd/fantom/         # Main entry point
│   ├── provider/           # Provider system
│   ├── environment/        # Environment management
│   ├── validation/         # Schema validation
│   ├── rpc/                # JSON-RPC server (stdio + HTTP)
│   ├── shared/             # Common utilities
│   └── README.md           # Core documentation
│
├── contrib/                # Contributed components
│   ├── providers/          # Protocol providers
│   │   └── http/           # HTTP/HTTPS provider
│   └── ui/                 # User interfaces
│       ├── web-ui/         # Web UI (recommended for prototyping)
│       └── fantom-ui/      # Electron UI
│
├── bin/                    # Build artifacts
├── Makefile                # Build system
└── README.md               # This file
```

## Quick Start

```bash
# Download dependencies
make deps

# Build everything
make all

# Install to ~/.fantom
make install

# Run demo
make demo
```

## Core Components

### src/
The core Fantom implementation written in Go. Provides:
- Plugin-based provider system (currently net/rpc, extensible to gRPC)
- JSON-RPC 2.0 server (extensible transport layer)
- Environment variable management
- JSON Schema validation

See [src/README.md](src/README.md) for detailed documentation.

### contrib/providers/
Protocol-specific provider implementations. Each provider is a standalone executable that communicates with the core via the plugin interface.

**Available Providers:**
- `http/` - HTTP/HTTPS request provider

**Creating a Provider:**
See [src/README.md#creating-providers](src/README.md#creating-providers) for the provider development guide.

### contrib/ui/
User interface implementations for interacting with Fantom.

**Available UIs:**
- `web-ui/` - Simple web UI (recommended for prototyping) - zero dependencies, single HTML file
- `fantom-ui/` - Electron-based desktop application

## Development

### Building the Core
```bash
make build
```

### Building Providers
```bash
make build-providers
```

### Building a Specific Provider
```bash
cd contrib/providers/http
go build -o ../../../bin/fantom-provider-http .
```

### Using the Web UI (Recommended)
```bash
# Start Fantom in HTTP mode
./bin/fantom --http

# Open the UI in your browser
open contrib/ui/web-ui/index.html
```

### Using the Electron UI
```bash
cd contrib/ui/fantom-ui
pnpm install
./dev.sh
```

## Usage

### Standalone Mode
```bash
./bin/fantom
```

### HTTP Mode (for web UI)
```bash
./bin/fantom --http
# Server starts at http://localhost:8080
# Open contrib/ui/web-ui/index.html in your browser
```

### RPC Mode (for stdio integration)
```bash
./bin/fantom --rpc
```

### With Custom Directories
```bash
./bin/fantom --provider-dir /path/to/providers --env-dir /path/to/environments
```

## Contributing

### Adding a Provider
1. Create a new directory under `contrib/providers/your-provider/`
2. Implement the `Provider` interface (see HTTP provider as reference)
3. Create a `go.mod` with a replace directive pointing to `../../../src`
4. Add build target to the Makefile if desired

### Adding a UI
1. Create a new directory under `contrib/ui/your-ui/`
2. Implement RPC client using the JSON-RPC 2.0 protocol
3. Communicate with core via stdin/stdout or other transport

## Architecture

Fantom uses a layered, extensible architecture:

**Provider Layer:**
- Abstract provider interface
- Factory pattern for different provider types (net/rpc, gRPC, etc.)
- Plugin system using hashicorp/go-plugin

**Transport Layer:**
- Abstract transport interface
- Stdio transport for process communication
- Extensible to HTTP, WebSocket, etc.

**Session Layer:**
- State management
- Environment variable handling
- Parameter validation

See [src/README.md](src/README.md) for detailed architecture documentation.

## License

MIT
