# API Documentation

## REST APIs
No inbound REST API is implemented. The system is a local CLI.

## CLI API

### `evidence-resume init`
- **Purpose**: Create starter project folders and samples.
- **Options**:
  - `--root <path>`: Target project root. Defaults to `.`.
- **Effects**: Creates `resume-sources`, `job-postings`, `outputs`, sample resume/job files, `.env.example`, and `AGENTS.md` when missing.

### `evidence-resume analyze`
- **Purpose**: Analyze a job posting into structured JSON.
- **Options**:
  - `--job-file <path>`: Read posting from a local markdown/text file.
  - `--job-url <url>`: Fetch posting from a URL.
  - `--out-file <path>`: Analysis output path. Defaults to `outputs/analysis.json`.
- **Validation**: Requires either `--job-file` or `--job-url`.
- **Effects**: Writes job analysis JSON when `--out-file` is provided.

### `evidence-resume generate`
- **Purpose**: Generate tailored resume materials from local evidence.
- **Options**:
  - `--job-file <path>`: Read posting from a local markdown/text file.
  - `--job-url <url>`: Fetch posting from a URL.
  - `--resume-dir <path>`: Resume source directory. Defaults to `resume-sources`.
  - `--out-dir <path>`: Output directory. Defaults to `outputs/latest`.
- **Validation**: Requires either `--job-file` or `--job-url`.
- **Effects**: Writes `resume.md`, `cover-letter.md`, `career-description.md`, `fit-report.md`, `tailoring-plan.json`, and `selected-evidence.json`.

### `evidence-resume validate`
- **Purpose**: Validate that a generated markdown document is grounded in selected evidence.
- **Options**:
  - `--document <path>`: Generated markdown document.
  - `--evidence <path>`: Selected evidence JSON file.
- **Effects**: Prints validation result JSON and exits nonzero when unsupported claims are found.

## Internal APIs

### `LlmClient`
- **Method**: `completeJson<TSchema>(request, schema): Promise<z.output<TSchema>>`
- **Parameters**: JSON prompt request and a Zod schema.
- **Return Types**: Parsed JSON conforming to the schema.

### `ResumeSourceRepository`
- **Method**: `list(dir): Promise<ResumeSource[]>`
- **Parameters**: Directory path containing markdown resume sources.
- **Return Types**: Sorted resume source objects.

### `JobPostingReader`
- **Method**: `read({ file, url }): Promise<string>`
- **Parameters**: Either a local file path or URL.
- **Return Types**: Raw job posting text.

### `DocumentWriter`
- **Methods**:
  - `ensureDir(path): Promise<void>`
  - `writeText(path, content): Promise<void>`
  - `writeJson(path, content): Promise<void>`
  - `exists(path): Promise<boolean>`
- **Purpose**: Abstract output and sample file creation.

### `parseResumeMarkdown`
- **Signature**: `parseResumeMarkdown(markdown: string, path?: string): ResumeSource`
- **Purpose**: Parse frontmatter and content into a validated resume source.

### `buildEvidenceIndex`
- **Signature**: `buildEvidenceIndex(sources: ResumeSource[]): EvidenceItem[]`
- **Purpose**: Convert resume source bullets into evidence items.

### `scoreEvidence`
- **Signature**: `scoreEvidence(evidence: EvidenceItem, keywords: string[]): ScoredEvidence`
- **Purpose**: Score one evidence item by keyword/tag matches.

### `selectEvidence`
- **Signature**: `selectEvidence(evidence: EvidenceItem[], keywords: string[], limit = 20): ScoredEvidence[]`
- **Purpose**: Select highest-scoring evidence items.

### `validateGeneratedDocument`
- **Signature**: `validateGeneratedDocument(document: string, evidence: EvidenceItem[]): ValidationResult`
- **Purpose**: Flag unsupported company, technology, and numeric claims.

## Data Models

### `ResumeSource`
- **Fields**: `id`, `type`, `title`, `company`, `role`, `period`, `tags`, `content`, `path`.
- **Relationships**: Produces one or more `EvidenceItem` records.
- **Validation**: Zod schema; `id`, `type`, and non-empty `content` are required.

### `EvidenceItem`
- **Fields**: `id`, `sourceId`, `sourcePath`, `type`, `company`, `role`, `period`, `tags`, `text`.
- **Relationships**: Derived from resume sources; selected evidence is passed to the LLM and validator.
- **Validation**: Evidence file reader validates JSON evidence shape.

### `ScoredEvidence`
- **Fields**: All `EvidenceItem` fields plus `score` and `matchedTerms`.
- **Relationships**: Used in tailoring prompt and selected evidence output.

### `JobPostingAnalysis`
- **Fields**: `title`, `company`, `keywords`, `requiredSkills`, `responsibilities`, `preferredQualifications`, `risks`.
- **Relationships**: Keywords feed evidence selection and tailoring prompt.
- **Validation**: Zod schema with defaults for arrays/title.

### `GeneratedDocuments`
- **Fields**: `resume`, `coverLetter`, `careerDescription`, `fitReport`.
- **Relationships**: Written to markdown outputs.
- **Validation**: Zod schema requires non-empty strings.

### `ValidationResult`
- **Fields**: `valid`, `issues`.
- **Relationships**: Returned by validate command.
- **Validation**: Issues are derived by scanning unsupported proper nouns, known technologies, and numeric claims.
