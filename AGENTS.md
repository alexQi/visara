# Agent Guidelines for Visara Project

This document provides comprehensive guidelines for AI agents working on the Visara project. Follow these instructions precisely to maintain code quality, consistency, and project standards.

## Project Overview

Visara is a Model Context Protocol (MCP) compliant visual analysis server that provides image processing capabilities through the official MCP protocol. It integrates with Qwen-VL Plus API for advanced multimodal image analysis and is designed for frontend development workflows.

## Build Commands

### Development Workflow
```bash
# Install dependencies
npm install

# Build the project (TypeScript compilation)
npm run build

# Start the production server
npm start

# Development mode with auto-restart
npm run dev

# Watch mode for continuous compilation
npm run dev:watch
```

### Docker Commands
```bash
# Build and run with Docker Compose
docker-compose up --build

# Build Docker image only
docker build -t visara .

# Run Docker container
docker run -p 9451:9451 --env-file .env visara
```

### Testing Commands
The project currently does not have a formal testing setup. When adding tests, follow these guidelines:

```bash
# Placeholder for future test commands
# Unit tests should be placed in __tests__ directories alongside source files
# Integration tests should be in /tests directory
```

**Note**: Since there are no existing tests, any new functionality should include appropriate unit and integration tests.

## Code Style Guidelines

### TypeScript Configuration
- Target: ES2020
- Module system: CommonJS
- Strict mode: Enabled (`"strict": true`)
- Always use explicit types over implicit inference when the type isn't immediately obvious
- Use `interface` for public APIs and object shapes, `type` for unions and complex types
- Enable `esModuleInterop` and `skipLibCheck` as configured

### File Structure and Organization
- Follow the existing MVC-like pattern:
  - `src/controllers/`: Handle request processing and orchestration
  - `src/services/`: Business logic and external API interactions
  - `src/middleware/`: Request validation and preprocessing
  - `src/utils/`: Utility functions and helper classes
  - `src/models/`: TypeScript interfaces and data structures
- All source files must be in the `src/` directory
- Output compiled files to `dist/` directory
- Use `index.ts` as barrel files for exports when appropriate

### Imports and Dependencies
- Use absolute imports from project root when possible
- Group imports in this order:
  1. Built-in Node.js modules (`fs`, `path`, etc.)
  2. External dependencies (`express`, `axios`, etc.)
  3. MCP SDK imports (`@modelcontextprotocol/sdk`)
  4. Local project imports (controllers, services, utils, models)
- Avoid circular dependencies
- Use named imports over default imports when possible for better tree-shaking
- External dependencies should be added via `npm install --save` for runtime dependencies or `--save-dev` for development dependencies

### Formatting and Naming Conventions
- **Variables and Functions**: camelCase (e.g., `imageController`, `processImageRequest`)
- **Classes**: PascalCase (e.g., `ImageController`, `QwenVlService`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_FILE_SIZE`, `CACHE_TTL`)
- **Interfaces**: PascalCase with descriptive names (e.g., `ImageProcessingRequest`, `ImageAnalysisResult`)
- **Files**: lowercase with descriptive names (e.g., `imageController.ts`, `qwenVlService.ts`)
- **Boolean variables**: Prefix with `is`, `has`, `can`, etc. (e.g., `isEnabled`, `hasCache`)
- Use 2 spaces for indentation (no tabs)
- Maximum line length: 120 characters
- Always use semicolons to terminate statements

### Error Handling
- Never suppress errors with empty catch blocks
- Always log errors with appropriate context using `console.error()`
- Use specific error messages that help with debugging
- Throw custom errors with meaningful messages when validation fails
- Handle both synchronous and asynchronous errors appropriately
- For HTTP responses, use appropriate status codes:
  - 400: Bad request/validation errors
  - 404: Resource not found
  - 500: Internal server errors
  - 502: Bad gateway (external service failures)

### Type Safety
- Never use `any` type - always provide explicit types
- Never use `@ts-ignore` or `@ts-expect-error` comments
- Use TypeScript's strict null checking (`strictNullChecks: true`)
- Validate external input using Zod schemas (as seen in the MCP tool registration)
- Use discriminated unions for complex conditional types
- Leverage TypeScript's utility types (`Partial`, `Required`, `Pick`, etc.) when appropriate

### Asynchronous Code
- Always use `async/await` over Promise chains for better readability
- Handle all promise rejections properly
- Use proper error handling in async functions
- Avoid mixing callback-style and promise-style code
- Use `Promise.all()` for parallel operations when appropriate

### Caching Strategy
- The project uses `node-cache` for caching
- Always check cache before making external API calls
- Generate consistent cache keys using the `CacheManager.generateImageCacheKey()` method
- Set appropriate TTL values based on the data volatility
- Cache both successful results and error states when appropriate to prevent repeated failures

### Environment Configuration
- Use the `ConfigManager` singleton for accessing configuration
- All environment variables should have sensible defaults
- Never hardcode sensitive information like API keys
- Use `.env.example` as a template for required environment variables
- Validate required environment variables at startup

### MCP Protocol Compliance
- Always register tools using the official `@modelcontextprotocol/sdk`
- Follow MCP schema definitions precisely
- Use Zod for input validation in tool registrations
- Return content in the standard MCP format: `{ content: [{ type: 'text', text: '...' }] }`
- Handle errors gracefully and return user-friendly error messages

### Security Considerations
- Validate all file uploads (size, MIME type, content)
- Sanitize file paths to prevent directory traversal attacks
- Limit file upload sizes (currently 10MB max)
- Restrict allowed MIME types for security
- Never execute user-provided code or scripts
- Use secure HTTP headers and CORS configuration

### Performance Optimization
- Implement caching for expensive operations (already done for image analysis)
- Use streaming for large file processing when possible
- Optimize database queries (not applicable currently as there's no database)
- Minimize external API calls through proper caching
- Use appropriate data structures for performance-critical operations

### Documentation Standards
- Document all public functions, classes, and interfaces with JSDoc comments
- Include parameter descriptions, return types, and examples where helpful
- Keep README.md updated with new features and changes
- Document environment variables and their purposes
- Update the AGENTS.md file when project standards change

### Git and Version Control
- Write clear, descriptive commit messages following conventional commits:
  - `feat: add new functionality`
  - `fix: resolve bug or issue`
  - `chore: maintenance tasks`
  - `docs: documentation changes`
  - `style: formatting changes`
  - `refactor: code restructuring`
  - `test: adding or updating tests`
- Keep commits focused and atomic (one logical change per commit)
- Reference relevant issues or pull requests in commit messages
- Never commit sensitive information or credentials

### Future Enhancement Guidelines
- When adding new MCP tools, follow the existing pattern in `server.ts`
- New controllers should follow the same error handling and validation patterns
- Services should be stateless and easily testable
- Middleware should be reusable and follow Express middleware patterns
- Always consider backward compatibility when making changes
- Add appropriate logging for debugging and monitoring

## Agent-Specific Instructions

When working as an AI agent on this repository:

1. **Always read this file first** before making any changes
2. **Follow the existing code patterns** exactly as demonstrated in the source files
3. **Never introduce breaking changes** without explicit approval
4. **Add tests for all new functionality** (even though none exist currently)
5. **Validate all assumptions** about the codebase before implementing changes
6. **Use the ConfigManager singleton** for accessing configuration values
7. **Leverage the existing caching infrastructure** for performance optimization
8. **Maintain MCP protocol compliance** in all tool implementations
9. **Handle errors gracefully** and provide meaningful feedback to users
10. **Document your changes** appropriately in both code and README when necessary

Remember that this project serves as an MCP server, so all changes should maintain compatibility with the Model Context Protocol specification and the official SDK.