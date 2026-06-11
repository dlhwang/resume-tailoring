import { describe, expect, it } from "vitest";
import { parseResumeMarkdown } from "./resume.js";

describe("parseResumeMarkdown", () => {
  it("parses markdown resume source frontmatter and body", () => {
    const source = parseResumeMarkdown(`---
id: exp-wefun-devops
type: experience
company: Wefun
role: DevOps Unit Lead
period: 2022-10 ~ 2024-10
tags:
  - spring
  - aws
---

# Wefun DevOps Unit Lead

## 성과
- 약 2년간 전체 4,200건의 운영 티켓 중 약 1,500건을 직접 처리했다.
`);

    expect(source).toMatchObject({
      id: "exp-wefun-devops",
      type: "experience",
      company: "Wefun",
      role: "DevOps Unit Lead",
      tags: ["spring", "aws"]
    });
    expect(source.content).toContain("1,500건");
  });
});
