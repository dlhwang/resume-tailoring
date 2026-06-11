# Dependencies

## Internal Dependencies

```mermaid
flowchart LR
    Cli["src/cli"] --> Application["src/application"]
    Cli --> Shared["src/shared"]
    Shared --> Infrastructure["src/infrastructure"]
    Application --> Domain["src/domain"]
    Application --> Prompts["src/prompts"]
    Infrastructure --> Application
    Infrastructure --> Domain
    Prompts --> Application
    Prompts --> Domain
```

Text alternative: `src/cli` depends on application and shared composition. `src/application` depends on domain and prompts through ports. `src/infrastructure` implements application ports and uses domain parsing. `src/shared` wires infrastructure adapters.

### `src/cli` depends on `src/application`
- **Type**: Compile/runtime.
- **Reason**: Commands call use cases.

### `src/cli` depends on `src/shared`
- **Type**: Runtime.
- **Reason**: Commands need concrete runtime ports.

### `src/application` depends on `src/domain`
- **Type**: Compile/runtime.
- **Reason**: Use cases use schemas, evidence logic, and validation.

### `src/application` depends on `src/prompts`
- **Type**: Runtime.
- **Reason**: Use cases build LLM requests.

### `src/infrastructure` depends on `src/application`
- **Type**: Compile.
- **Reason**: Adapters implement port interfaces.

### `src/infrastructure` depends on `src/domain`
- **Type**: Runtime.
- **Reason**: Resume repository parses markdown into domain models.

## External Dependencies

### cheerio
- **Version**: ^1.0.0
- **Purpose**: Remove markup and extract body text from HTML job posting pages.
- **License**: See package metadata in installed dependency.

### commander
- **Version**: ^12.1.0
- **Purpose**: CLI command and option parsing.
- **License**: See package metadata in installed dependency.

### dotenv
- **Version**: ^16.4.7
- **Purpose**: Load `.env` values, including OpenAI settings.
- **License**: See package metadata in installed dependency.

### fast-glob
- **Version**: ^3.3.3
- **Purpose**: Find markdown resume source files recursively.
- **License**: See package metadata in installed dependency.

### gray-matter
- **Version**: ^4.0.3
- **Purpose**: Parse markdown frontmatter.
- **License**: See package metadata in installed dependency.

### openai
- **Version**: ^4.77.0
- **Purpose**: Call OpenAI Chat Completions for JSON output.
- **License**: See package metadata in installed dependency.

### zod
- **Version**: ^3.24.1
- **Purpose**: Runtime schema validation.
- **License**: See package metadata in installed dependency.

### @types/node
- **Version**: ^22.10.2
- **Purpose**: Node.js type definitions.
- **License**: See package metadata in installed dependency.

### tsx
- **Version**: ^4.19.2
- **Purpose**: TypeScript execution support.
- **License**: See package metadata in installed dependency.

### typescript
- **Version**: ^5.7.2
- **Purpose**: TypeScript compiler.
- **License**: See package metadata in installed dependency.

### vitest
- **Version**: ^2.1.8
- **Purpose**: Test runner.
- **License**: See package metadata in installed dependency.
