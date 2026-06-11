import { z } from "zod";

export const JobPostingAnalysisSchema = z.object({
  title: z.string().default("Unknown role"),
  company: z.string().optional(),
  keywords: z.array(z.string()).default([]),
  requiredSkills: z.array(z.string()).default([]),
  responsibilities: z.array(z.string()).default([]),
  preferredQualifications: z.array(z.string()).default([]),
  risks: z.array(z.string()).default([])
});

export type JobPostingAnalysis = z.infer<typeof JobPostingAnalysisSchema>;

export function keywordsFromAnalysis(analysis: JobPostingAnalysis): string[] {
  return [
    ...analysis.keywords,
    ...analysis.requiredSkills,
    ...analysis.responsibilities,
    ...analysis.preferredQualifications
  ];
}
