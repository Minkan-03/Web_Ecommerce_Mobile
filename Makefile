SHELL := /bin/bash

CLIENT_DIR = ./client
SERVER_DIR = ./server

# Default environment is development
ENV ?= dev

# Load nvm
NVM_DIR = $(HOME)/.nvm
NVM_SCRIPT = $(NVM_DIR)/nvm.sh

# Check for client node_modules, install if not present
check-client-deps:
	@if [ ! -d "$(CLIENT_DIR)/node_modules" ]; then \
		[ -s "$(NVM_SCRIPT)" ] && . "$(NVM_SCRIPT)"; \
		echo "Installing client dependencies..."; \
		nvm install 16.13.2; \
		nvm use 16.13.2; \
		cd "$(CLIENT_DIR)" && npm install; \
	else \
		echo "Client dependencies already installed."; \
	fi

# Check for server node_modules, install if not present
check-server-deps:
	@if [ ! -d "$(SERVER_DIR)/node_modules" ]; then \
		echo "Installing server dependencies..."; \
		cd "$(SERVER_DIR)" && npm install; \
	else \
		echo "Server dependencies already installed."; \
	fi

# Target to install both client and server dependencies
install: check-client-deps check-server-deps

# Run the server (Node.js) and client (React.js) based on environment (dev/prod)
run:
	@echo "Running environment: $(ENV)"; \
	if [ "$(ENV)" = "dev" ]; then \
		echo "Starting in development mode..."; \
		( \
			cd "$(SERVER_DIR)" && npm run start:dev \
		) & \
		( \
			[ -s "$(NVM_SCRIPT)" ] && . "$(NVM_SCRIPT)"; \
			nvm use 16.13.2; \
			cd "$(CLIENT_DIR)" && npm start \
		) & \
		wait; \
	elif [ "$(ENV)" = "prod" ]; then \
		echo "Starting in production mode..."; \
		( \
			cd "$(SERVER_DIR)" && npm run start:prod \
		) & \
		( \
			[ -s "$(NVM_SCRIPT)" ] && . "$(NVM_SCRIPT)"; \
			nvm use 16.13.2; \
			cd "$(CLIENT_DIR)" && npm run build && npm run serve \
		) & \
		wait; \
	else \
		echo "Unknown environment: $(ENV). Use 'dev' or 'prod'"; \
	fi

# Clean both client and server (removes node_modules)
clean:
	@echo "Cleaning up..."; \
	rm -rf "$(CLIENT_DIR)/node_modules" "$(SERVER_DIR)/node_modules"

.PHONY: check-client-deps check-server-deps install run clean
