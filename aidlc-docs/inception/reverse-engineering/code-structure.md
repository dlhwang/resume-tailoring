# Code Structure

## Build System
- **Type**: npm
- **Configuration**: `package.json` scripts run TypeScript build/typecheck and Vitest tests. `tsconfig.json` targets ES2022 with NodeNext modules and emits declarations/source maps to `dist`.

## Module Hierarchy

```mermaid
flowchart TB
    Cli["cli/index.ts"]
    Ports["application/ports.ts"]
    UseCases["application use cases"]
    Domain["domain modules"]
    Prompts["prompt builders"]
    Infra["infrastructure adapters"]
    Shared["shared/createPorts.ts"]

    Cli --> Shared
    Cli --> UseCases
    Shared --> Infra
    UseCases --> Ports
    UseCases --> Domain
    UseCases --> Prompts
    Infra --> Ports
    Infra --> Domain
```

Text alternative: the CLI uses shared runtime composition and application use cases. Use cases depend on ports, domain, and prompts. Infrastructure implements ports and is wired by shared composition.

## Existing Files Inventory
- `src/cli/index.ts` - Defines the `evidence-resume` CLI commands: `init`, `analyze`, `generate`, and `validate`.
- `src/application/ports.ts` - Defines LLM, repository, reader, writer, and use-case port set interfaces.
- `src/application/initProject.ts` - Creates local workspace folders and sample starter files.
- `src/application/analyzeJobPosting.ts` - Reads a job posting and asks the LLM for structured job analysis.
- `src/application/generateDocuments.ts` - Runs the main evidence selection and document generation flow.
- `src/application/validateDocument.ts` - Application wrapper for generated document validation.
- `src/application/generateDocuments.test.ts` - Tests the generation flow with fake ports and fake LLM behavior.
- `src/domain/resume.ts` - Parses resume markdown with frontmatter into validated `ResumeSource` objects.
- `src/domain/resume.test.ts` - Tests markdown resume parsing.
- `src/domain/evidence.ts` - Builds evidence chunks, scores evidence against keywords, and selects relevant evidence.
- `src/domain/evidence.test.ts` - Tests evidence indexing, scoring, and selection.
- `src/domain/jobPosting.ts` - Defines job analysis schema and keyword extraction helper.
- `src/domain/generatedDocument.ts` - Defines generated document schema and validation of unsupported claims.
- `src/domain/generatedDocument.test.ts` - Tests document validation for grounded and unsupported claims.
- `src/infrastructure/fsDocumentWriter.ts` - Filesystem document writer adapter.
- `src/infrastructure/fsResumeSourceRepository.ts` - Reads markdown resume sources from a directory using `fast-glob`.
- `src/infrastructure/jobPostingReaders.ts` - Reads job postings from files or URLs and extracts visible HTML body text.
- `src/infrastructure/openAiLlmClient.ts` - OpenAI-backed JSON completion adapter.
- `src/infrastructure/readJsonFile.ts` - Reads document/evidence files for validation command.
- `src/prompts/jobAnalysisPrompt.ts` - Builds job posting analysis prompt.
- `src/prompts/tailoringPrompt.ts` - Builds document generation prompt using analysis and selected evidence.
- `src/shared/createPorts.ts` - Instantiates runtime adapters and loads environment variables.
- `package.json` - Package metadata, binary entry, dependencies, scripts.
- `tsconfig.json` - TypeScript compiler settings.
- `vitest.config.ts` - Vitest configuration.

## Design Patterns

### Ports and Adapters
- **Location**: `src/application/ports.ts`, `src/infrastructure/*`, `src/shared/createPorts.ts`.
- **Purpose**: Keep application and domain independent from filesystem, HTTP, and OpenAI SDK details.
- **Implementation**: Application use cases accept typed port sets. Runtime composition injects concrete infrastructure adapters.

### Schema Validation
- **Location**: `src/domain/resume.ts`, `src/domain/jobPosting.ts`, `src/domain/generatedDocument.ts`, `src/infrastructure/readJsonFile.ts`.
- **Purpose**: Validate frontmatter, LLM JSON output, and evidence files at boundaries.
- **Implementation**: `zod` schemas parse untrusted data into typed values.

### Prompt Builder
- **Location**: `src/prompts/*`.
- **Purpose**: Centralize LLM instructions and keep application orchestration readable.
- **Implementation**: Functions return `LlmJsonRequest` objects consumed by `LlmClient`.

## Critical Dependencies

### commander
- **Version**: ^12.1.0
- **Usage**: CLI command and option parsing.
- **Purpose**: Provide user-facing command surface.

### gray-matter
- **Version**: ^4.0.3
- **Usage**: Resume markdown frontmatter parsing.
- **Purpose**: Support structured resume evidence files.

### zod
- **Version**: ^3.24.1
- **Usage**: Runtime validation for schemas and LLM responses.
- **Purpose**: Prevent invalid external data from entering domain/application flows.

### fast-glob
- **Version**: ^3.3.3
- **Usage**: Find resume markdown files recursively.
- **Purpose**: Build evidence from local resume source directories.

### cheerio
- **Version**: ^1.0.0
- **Usage**: Extract readable text from HTML job posting pages.
- **Purpose**: Support `--job-url` without keeping HTML markup.

### openai
- **Version**: ^4.77.0
- **Usage**: JSON completion calls.
- **Purpose**: Analyze job postings and generate tailored documents.

### vitest
- **Version**: ^2.1.8
- **Usage**: Unit tests.
- **Purpose**: Validate domain logic and the generate command core flow.
