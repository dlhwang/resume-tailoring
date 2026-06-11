# Component Inventory

## Application Packages
- `src/cli` - CLI command entry point and user interaction surface.
- `src/application` - Use cases and port contracts.

## Infrastructure Packages
- `src/infrastructure` - Filesystem, URL, HTML parsing, JSON file, and OpenAI adapters.

## Shared Packages
- `src/domain` - Core models, schemas, evidence logic, and validation.
- `src/prompts` - LLM prompt construction.
- `src/shared` - Runtime port composition.

## Test Packages
- `src/application/*.test.ts` - Application flow tests with fake adapters.
- `src/domain/*.test.ts` - Domain parsing, scoring, and validation tests.

## Total Count
- **Total Packages**: 6 source package folders
- **Application**: 2
- **Infrastructure**: 1
- **Shared**: 3
- **Test**: 2 test groupings

## Source File Count
- **Production TypeScript files**: 17
- **Test TypeScript files**: 4
- **Configuration files**: 3 primary files (`package.json`, `tsconfig.json`, `vitest.config.ts`)
