# System Architecture

## System Overview
`evidence-resume` is a single-package TypeScript Node.js CLI. It follows a ports-and-adapters style: CLI commands invoke application use cases, application code depends on port interfaces, domain modules hold pure parsing/scoring/validation logic, and infrastructure modules implement filesystem, HTTP, HTML parsing, and OpenAI access.

## Architecture Diagram

```mermaid
flowchart TB
    Cli["src/cli"]
    App["src/application"]
    Domain["src/domain"]
    Prompts["src/prompts"]
    Infra["src/infrastructure"]
    Shared["src/shared"]
    FileSystem["Local filesystem"]
    JobUrl["Job posting URL"]
    OpenAI["OpenAI API"]

    Cli --> App
    Cli --> Shared
    Shared --> Infra
    App --> Domain
    App --> Prompts
    App --> Infra
    Infra --> FileSystem
    Infra --> JobUrl
    Infra --> OpenAI
```

Text alternative: CLI composes shared runtime ports, application use cases coordinate domain and prompts through ports, and infrastructure adapters perform external IO.

## Component Descriptions

### src/cli
- **Purpose**: Command-line entry point.
- **Responsibilities**: Configure `commander`, parse options, call use cases, print completion messages and validation JSON.
- **Dependencies**: application, infrastructure file reader/writer helpers, shared port factory.
- **Type**: Application entry point.

### src/application
- **Purpose**: Use-case orchestration.
- **Responsibilities**: Initialize project folders, analyze job postings, generate documents, validate documents, define ports.
- **Dependencies**: domain and prompts; depends only on port interfaces for external effects.
- **Type**: Application service layer.

### src/domain
- **Purpose**: Core business rules and schemas.
- **Responsibilities**: Resume markdown parsing, evidence indexing/scoring/selection, job analysis schema, generated document schema, claim validation.
- **Dependencies**: `gray-matter`, `zod`.
- **Type**: Domain model and pure logic.

### src/infrastructure
- **Purpose**: Adapter implementations.
- **Responsibilities**: Filesystem reads/writes, markdown globbing, job posting URL fetch and HTML extraction, OpenAI JSON completion.
- **Dependencies**: Node fs/path, `fast-glob`, `cheerio`, `openai`.
- **Type**: Infrastructure adapters.

### src/prompts
- **Purpose**: Prompt builders.
- **Responsibilities**: Build structured job-analysis and document-tailoring LLM requests.
- **Dependencies**: application port request type and domain types.
- **Type**: Prompt support.

### src/shared
- **Purpose**: Runtime composition.
- **Responsibilities**: Instantiate concrete adapters for CLI execution.
- **Dependencies**: infrastructure adapters and `dotenv/config`.
- **Type**: Composition root.

## Data Flow

```mermaid
sequenceDiagram
    participant User
    participant CLI
    participant App
    participant Repo
    participant Reader
    participant Domain
    participant LLM
    participant Writer

    User->>CLI: evidence-resume generate
    CLI->>App: generateDocuments(options)
    App->>Repo: list(resumeDir)
    Repo-->>App: resume sources
    App->>Domain: buildEvidenceIndex(sources)
    App->>Reader: read(job file or URL)
    Reader-->>App: job text
    App->>LLM: job analysis prompt
    LLM-->>App: structured analysis
    App->>Domain: selectEvidence(index, keywords)
    App->>LLM: tailoring prompt
    LLM-->>App: generated documents JSON
    App->>Writer: write markdown and JSON outputs
    App-->>CLI: result summary
```

Text alternative: generation reads resume sources and a job posting, gets structured analysis, selects matching evidence, asks the LLM for grounded documents, and writes all outputs.

## Integration Points
- **External APIs**: OpenAI Chat Completions API for JSON outputs.
- **Databases**: None.
- **Third-party Services**: Arbitrary job posting URLs via `fetch`.

## Infrastructure Components
- **CDK Stacks**: None detected.
- **Deployment Model**: Local Node.js CLI package built to `dist`.
- **Networking**: Outbound HTTP for job posting URLs and OpenAI API calls.
