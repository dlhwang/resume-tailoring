# evidence-resume

Evidence-based resume tailoring CLI for generating job-specific application materials from local markdown resume evidence.

The tool reads resume evidence files, analyzes a job posting with an LLM, selects relevant evidence, and writes grounded markdown outputs such as a tailored resume, cover letter, career description, and fit report. It is designed to avoid invented companies, metrics, skills, periods, or responsibilities by keeping generation tied to local evidence.

## Features

- Initialize a local resume-tailoring workspace with sample files.
- Read job postings from a local file or URL.
- Parse resume evidence from markdown files with YAML frontmatter.
- Score and select evidence against job posting keywords.
- Generate tailored markdown documents through an OpenAI-compatible LLM port.
- Save machine-readable tailoring and selected-evidence JSON files.
- Validate generated documents for unsupported companies, technologies, and numeric claims.

## Requirements

- Node.js 20 or newer
- npm
- OpenAI API key for `analyze` and `generate`

## Installation

```bash
npm install
npm run build
```

For local development, run commands through the compiled CLI after building:

```bash
node dist/cli/index.js --help
```

When installed as a package, the binary name is:

```bash
evidence-resume
```

## Configuration

Create a `.env` file or export these environment variables:

```bash
OPENAI_API_KEY=your_api_key
OPENAI_MODEL=gpt-4o-mini
```

`OPENAI_MODEL` is optional and defaults to `gpt-4o-mini`.

## Quick Start

Create a starter workspace:

```bash
node dist/cli/index.js init
```

This creates:

```text
resume-sources/
job-postings/
outputs/
.env.example
AGENTS.md
```

Analyze a job posting:

```bash
node dist/cli/index.js analyze --job-file job-postings/sample-job.md
```

Generate tailored documents:

```bash
node dist/cli/index.js generate \
  --job-file job-postings/sample-job.md \
  --resume-dir resume-sources \
  --out-dir outputs/latest
```

Validate a generated document:

```bash
node dist/cli/index.js validate \
  --document outputs/latest/resume.md \
  --evidence outputs/latest/selected-evidence.json
```

## CLI Commands

### `init`

Creates starter directories and sample files.

```bash
node dist/cli/index.js init --root .
```

Options:

- `--root <path>`: Target project root. Defaults to `.`.

### `analyze`

Reads a job posting and writes structured analysis JSON.

```bash
node dist/cli/index.js analyze --job-file job-postings/sample-job.md
node dist/cli/index.js analyze --job-url https://example.com/job
```

Options:

- `--job-file <path>`: Local job posting markdown or text file.
- `--job-url <url>`: Job posting URL.
- `--out-file <path>`: Output JSON path. Defaults to `outputs/analysis.json`.

### `generate`

Reads resume evidence and a job posting, selects matching evidence, and writes tailored outputs.

```bash
node dist/cli/index.js generate --job-file job-postings/sample-job.md
```

Options:

- `--job-file <path>`: Local job posting markdown or text file.
- `--job-url <url>`: Job posting URL.
- `--resume-dir <path>`: Resume source directory. Defaults to `resume-sources`.
- `--out-dir <path>`: Output directory. Defaults to `outputs/latest`.

Generated files:

- `resume.md`
- `cover-letter.md`
- `career-description.md`
- `fit-report.md`
- `tailoring-plan.json`
- `selected-evidence.json`

### `validate`

Checks whether generated markdown contains unsupported claims compared with selected evidence.

```bash
node dist/cli/index.js validate \
  --document outputs/latest/resume.md \
  --evidence outputs/latest/selected-evidence.json
```

Options:

- `--document <path>`: Generated markdown file.
- `--evidence <path>`: Selected evidence JSON file.

The command prints JSON and exits with a nonzero status when validation fails.

## Resume Source Format

Resume sources are markdown files with frontmatter:

```markdown
---
id: exp-wefun-devops
type: experience
company: Wefun
role: DevOps Unit Lead
period: 2022-10 ~ 2024-10
tags:
  - spring
  - aws
  - operations
---

# Wefun DevOps Unit Lead

## Responsibilities
- Operated and improved backend services.

## Results
- Directly handled 1,500 operations tasks from a larger queue of 4,200 tasks over 24 months.
```

Supported `type` values:

- `experience`
- `project`
- `skill`
- `education`
- `certification`
- `summary`
- `other`

Evidence is usually extracted from markdown bullet lines. If a source has no bullets, the full markdown body is used as one evidence item.

## Architecture

The codebase follows a small ports-and-adapters structure:

- `src/cli` - Commander-based CLI entry point.
- `src/application` - Use cases and port interfaces.
- `src/domain` - Resume parsing, evidence scoring, job analysis schemas, generated document validation.
- `src/infrastructure` - Filesystem, URL, HTML parsing, JSON reading, and OpenAI adapters.
- `src/prompts` - LLM prompt builders.
- `src/shared` - Runtime adapter composition.

Application and domain modules do not directly depend on filesystem, HTTP, or the OpenAI SDK. Those concerns are injected through ports such as `LlmClient`, `ResumeSourceRepository`, `JobPostingReader`, and `DocumentWriter`.

## Development

Run type checking:

```bash
npm run typecheck
```

Run tests:

```bash
npm test
```

Build:

```bash
npm run build
```

The test suite uses fake LLM and IO ports for the core generation flow, so tests do not call the real OpenAI API.

## Current Limitations

- Generated document validation is heuristic and may produce false positives or miss subtle unsupported claims.
- URL job posting extraction reads visible body text and may include page navigation or unrelated content.
- There is no dedicated CLI integration test suite yet.
- Some existing sample/test Korean text appears mojibake-encoded and should be normalized in a future cleanup.
