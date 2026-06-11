# Business Overview

## Business Context Diagram

```mermaid
flowchart LR
    Candidate["Resume owner"]
    LocalSources["Local resume markdown evidence"]
    JobInput["Job posting file or URL"]
    Cli["evidence-resume CLI"]
    Llm["LLM JSON completion provider"]
    Outputs["Tailored markdown and JSON outputs"]

    Candidate --> LocalSources
    Candidate --> JobInput
    LocalSources --> Cli
    JobInput --> Cli
    Cli --> Llm
    Llm --> Cli
    Cli --> Outputs
```

Text alternative: a resume owner maintains local markdown evidence and provides a job posting. The CLI reads both, asks an LLM for structured analysis and tailored documents, then writes grounded markdown and JSON outputs.

## Business Description
- **Business Description**: Evidence-based resume tailoring CLI that helps a resume owner generate job-specific application materials while grounding claims in local resume evidence.
- **Business Transactions**:
  - **Initialize workspace**: Create local directories, sample resume evidence, sample job posting, `.env.example`, and project guidance.
  - **Analyze job posting**: Read a job posting from a file or URL and produce structured job analysis JSON.
  - **Generate tailored documents**: Parse resume evidence, score evidence against job analysis, call an LLM, and write resume, cover letter, career description, fit report, tailoring plan, and selected evidence files.
  - **Validate generated document**: Check whether generated markdown introduces unsupported companies, technologies, or numeric claims.
- **Business Dictionary**:
  - **Resume source**: A markdown file with frontmatter describing a factual resume evidence item.
  - **Evidence item**: A bullet or source chunk extracted from a resume source.
  - **Selected evidence**: Evidence items scored as relevant to a job posting.
  - **Tailoring plan**: JSON summary of job analysis and selected evidence IDs used for generation.
  - **Fit report**: Markdown explanation of how the selected evidence aligns with the job posting.

## Component Level Business Descriptions

### CLI
- **Purpose**: Expose user-facing commands for initialization, analysis, generation, and validation.
- **Responsibilities**: Parse command options, compose runtime ports, call application use cases, and report output locations.

### Application
- **Purpose**: Coordinate business workflows independent from filesystem, HTTP, and OpenAI implementation details.
- **Responsibilities**: Validate command inputs, orchestrate readers/repositories/LLM/writers, and return workflow results.

### Domain
- **Purpose**: Model resume evidence, job posting analysis, evidence scoring, generated document schema, and grounding validation.
- **Responsibilities**: Parse resume markdown, build and score evidence, extract job keywords, validate generated outputs.

### Infrastructure
- **Purpose**: Implement external effects behind ports.
- **Responsibilities**: Read local files and URLs, parse HTML, list markdown sources, write output files, and call OpenAI.

### Prompts
- **Purpose**: Encapsulate LLM prompt construction.
- **Responsibilities**: Produce strict job analysis and tailoring prompts that discourage unsupported claims.
