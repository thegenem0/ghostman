.PHONY: all build build-providers install clean test

all: build build-providers

# Build the main fantom binary
build:
	@echo "Building fantom..."
	@mkdir -p bin
	@cd src && go build -o ../bin/fantom ./cmd/fantom

# Build contrib providers
build-providers:
	@echo "Building providers..."
	@mkdir -p bin
	@cd contrib/providers/http && go build -o ../../../bin/fantom-provider-http .

# Install to ~/.fantom
install: build build-providers
	@echo "Installing to ~/.fantom..."
	@mkdir -p ~/.fantom/providers
	@mkdir -p ~/.fantom/environments
	@cp bin/fantom-provider-http ~/.fantom/providers/
	@echo "Installation complete!"
	@echo "Fantom binary: bin/fantom"
	@echo "Providers installed to: ~/.fantom/providers"

# Clean build artifacts
clean:
	@echo "Cleaning..."
	@rm -rf bin

# Run tests
test:
	@echo "Running tests..."
	@cd src && go test ./...

# Run in demo mode
demo: build build-providers install
	@echo "Running demo..."
	@./bin/fantom

# Download dependencies
deps:
	@echo "Downloading dependencies..."
	@cd src && go mod download
	@cd src && go mod tidy
