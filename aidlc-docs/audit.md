## Initial Software Development Request
**Timestamp**: 2026-06-11T17:05:05+09:00
**User Input**: "먼저, D:\workspace\resume-tailoring\AGENTS.md를 읽어
로컬 CLI 앱 `evidence-resume`를 만들어줘.

목표:
내 이력서 정보가 여러 markdown 파일로 나뉘어 있고, 없으면 만들어야하고, 만들정보는 사용자가 md파일로 특정 폴더에다 현재기준 resume 나 경력기술서를 작성해서 두면 그것을 읽고 markdown 파일로 나눠 만들어줘. 그러면 그 지식들을 이용해서, 사용자가 채용공고 URL 또는 채용공고 텍스트 파일을 입력하면 그 공고에 맞는 자기소개서, 이력서 요약, 경력기술서, 공고 적합도 리포트를 markdown으로 생성하는 앱이야.

핵심 컨셉:
Evidence-based Resume Tailoring CLI.
생성 문서는 반드시 로컬 이력서 markdown 파일에 있는 근거 기반이어야 해.
없는 회사명, 없는 수치, 없는 기술, 없는 경력은 만들면 안 돼.

기술스택:
- TypeScript
- Node.js
- commander
- gray-matter
- zod
- fast-glob
- cheerio
- Vitest
- OpenAI API는 provider 인터페이스 뒤에 숨겨줘.
- 테스트에서는 실제 OpenAI API 호출 금지.

구조:
src/
  cli/
  domain/
  application/
  infrastructure/
  prompts/
  shared/

설계 원칙:
- domain/application은 파일시스템, HTTP, OpenAI SDK에 직접 의존하지 않게 해줘.
- LlmClient, ResumeSourceRepository, JobPostingReader, DocumentWriter 같은 port/interface를 둬.
- 처음부터 VectorDB, embedding, GUI, PDF, DOCX는 만들지 마.
- YAGNI 지켜줘. 폴더 예술 말고 실행되는 MVP를 우선해줘. 제발.

CLI 명령:
1. `evidence-resume init`
   - resume-sources, job-postings, outputs 디렉터리 생성
   - 샘플 이력서 markdown 생성
   - 샘플 채용공고 markdown 생성
   - .env.example 생성
   - AGENTS.md 생성

2. `evidence-resume analyze --job-file <path> | --job-url <url>`
   - 채용공고를 읽고 LLM으로 구조화 분석
   - outputs/analysis.json 생성

3. `evidence-resume generate --job-file <path> | --job-url <url> --resume-dir resume-sources --out-dir outputs/latest`
   - 이력서 markdown들을 읽음
   - evidence 목록 생성
   - 채용공고와 evidence를 매칭
   - 자기소개서, 이력서 요약, 경력기술서, fit-report 생성
   - outputs/latest 아래에 markdown과 JSON 결과 저장

4. `evidence-resume validate --document <path> --evidence <path>`
   - 생성 문서가 evidence에 없는 과장된 주장, 회사명, 기술명, 수치를 포함하는지 검사

Resume markdown 예시:
---

## Code Generation
**Timestamp**: 2026-06-11T17:20:52Z
**User Input**: "env.sample은 만들어줘"
**AI Response**: "Created root env.sample with OPENAI_API_KEY and OPENAI_MODEL entries based on the runtime configuration used by OpenAiLlmClient."
**Context**: Small implementation request after reverse engineering

---

## Verification
**Timestamp**: 2026-06-11T17:20:02Z
**User Input**: "use ai-dlc, 역공학 및 README.md파일을 만드시오"
**AI Response**: "Ran `npm.cmd test`; Vitest completed successfully with 4 test files and 7 tests passing."
**Context**: Reverse engineering verification

---

## Workspace Detection
**Timestamp**: 2026-06-11T17:14:31Z
**User Input**: "use ai-dlc, 역공학 및 README.md파일을 만드시오"
**AI Response**: "Displayed the AI-DLC welcome message, loaded common workflow/session/content/question rules, loaded extension opt-in prompts, scanned the workspace, detected an existing TypeScript/npm brownfield CLI project, and created AI-DLC state tracking."
**Context**: INCEPTION - Workspace Detection

---

## Reverse Engineering
**Timestamp**: 2026-06-11T17:14:31Z
**User Input**: "use ai-dlc, 역공학 및 README.md파일을 만드시오"
**AI Response**: "Analyzed the existing codebase and generated reverse engineering artifacts plus a root README.md. Created business overview, architecture, code structure, API documentation, component inventory, technology stack, dependencies, code quality assessment, timestamp metadata, and reverse engineering plan checklist."
**Context**: INCEPTION - Reverse Engineering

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
  - automation
---

# Wefun DevOps Unit Lead

## 역할
- 사내 서비스 운영, 장애 대응, 배포 관리, 모니터링 개선을 담당했다.

## 성과
- 약 2년간 전체 4,200건의 운영 티켓 중 약 1,500건을 직접 처리했다.

생성 산출물:
outputs/latest/
  resume.md
  cover-letter.md
  career-description.md
  fit-report.md
  tailoring-plan.json
  selected-evidence.json

필수 테스트:
- markdown resume source parsing
- evidence scoring
- evidence index building
- generated document validation
- generate command core flow with fake LLM

package scripts:
- build
- typecheck
- test
- lint 가능하면 추가"
**AI Response**: "Read AGENTS.md and started implementing a scoped TypeScript CLI MVP with ports, infrastructure adapters, tests, and package scripts."
**Context**: Workspace detection and construction kickoff.

---
