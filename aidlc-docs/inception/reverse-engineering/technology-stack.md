# Technology Stack

## Programming Languages
- **TypeScript** - ES2022 target - Primary implementation language.
- **JavaScript runtime** - Node.js >=20 - CLI runtime and package execution environment.

## Frameworks and Libraries
- **commander ^12.1.0** - CLI command parser.
- **gray-matter ^4.0.3** - Markdown frontmatter parser.
- **zod ^3.24.1** - Runtime schema validation.
- **fast-glob ^3.3.3** - Recursive markdown source discovery.
- **cheerio ^1.0.0** - HTML text extraction for job posting URLs.
- **dotenv ^16.4.7** - Environment variable loading for runtime configuration.
- **openai ^4.77.0** - OpenAI API client.

## Infrastructure
- **Local filesystem** - Resume sources, job postings, generated outputs, and validation inputs.
- **HTTP fetch** - Job posting URL retrieval.
- **OpenAI API** - Structured job analysis and document generation.

## Build Tools
- **npm** - Dependency management and script runner.
- **TypeScript 5.7.2** - Compilation, type checking, declarations, source maps.
- **tsx ^4.19.2** - TypeScript execution support when needed by development workflows.

## Testing Tools
- **Vitest ^2.1.8** - Unit and application flow testing.

## Package Scripts
- `npm run build` - Compile TypeScript to `dist`.
- `npm run typecheck` - Type-check without emitting output.
- `npm test` - Run Vitest tests.
- `npm run lint` - Currently aliases TypeScript no-emit type checking.
