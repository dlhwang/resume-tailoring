import matter from "gray-matter";
import { z } from "zod";

export const resumeSourceTypes = [
  "experience",
  "project",
  "skill",
  "education",
  "certification",
  "summary",
  "other"
] as const;

export const ResumeSourceSchema = z.object({
  id: z.string().min(1),
  type: z.enum(resumeSourceTypes),
  title: z.string().optional(),
  company: z.string().optional(),
  role: z.string().optional(),
  period: z.string().optional(),
  tags: z.array(z.string()).default([]),
  content: z.string().min(1),
  path: z.string().optional()
});

export type ResumeSource = z.infer<typeof ResumeSourceSchema>;

const ResumeFrontmatterSchema = ResumeSourceSchema.omit({ content: true, path: true }).extend({
  tags: z.array(z.string()).optional()
});

export function parseResumeMarkdown(markdown: string, path?: string): ResumeSource {
  const parsed = matter(markdown);
  const frontmatter = ResumeFrontmatterSchema.parse(parsed.data);

  return ResumeSourceSchema.parse({
    ...frontmatter,
    tags: frontmatter.tags ?? [],
    content: parsed.content.trim(),
    path
  });
}
