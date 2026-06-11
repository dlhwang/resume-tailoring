import type { DocumentWriter } from "./ports.js";

export async function initProject(writer: DocumentWriter, rootDir = ".") {
  const dirs = ["resume-sources", "job-postings", "outputs"];

  for (const dir of dirs) {
    await writer.ensureDir(join(rootDir, dir));
  }

  await writeIfMissing(writer, join(rootDir, "resume-sources/exp-wefun-devops.md"), sampleResume);
  await writeIfMissing(writer, join(rootDir, "job-postings/sample-job.md"), sampleJobPosting);
  await writeIfMissing(writer, join(rootDir, ".env.example"), envExample);
  await writeIfMissing(writer, join(rootDir, "AGENTS.md"), agentsTemplate);

  return {
    created: dirs
  };
}

async function writeIfMissing(writer: DocumentWriter, path: string, content: string) {
  if (!(await writer.exists(path))) {
    await writer.writeText(path, content);
  }
}

function join(root: string, path: string) {
  return root === "." ? path : `${root.replace(/[\\/]+$/, "")}/${path}`;
}

const sampleResume = `---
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
- Spring 기반 서비스의 배포와 운영 안정성 개선 업무를 수행했다.

## 성과
- 약 2년간 전체 4,200건의 운영 티켓 중 약 1,500건을 직접 처리했다.
`;

const sampleJobPosting = `# Backend Platform Engineer

## Responsibilities
- Operate and improve backend services.
- Improve deployment, monitoring, and incident response.

## Requirements
- Spring
- AWS
- Operations automation
`;

const envExample = `OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
`;

const agentsTemplate = `# evidence-resume project notes

- Generated documents must be grounded in local resume markdown evidence.
- Do not invent companies, metrics, skills, periods, or responsibilities.
- Keep domain/application independent from filesystem, HTTP, and OpenAI SDK details.
`;
