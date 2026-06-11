import { readFile } from "node:fs/promises";
import * as cheerio from "cheerio";
import type { JobPostingReader } from "../application/ports.js";

export class CompositeJobPostingReader implements JobPostingReader {
  async read(input: { file?: string; url?: string }): Promise<string> {
    if (input.file) {
      return readFile(input.file, "utf8");
    }

    if (input.url) {
      const response = await fetch(input.url);
      if (!response.ok) {
        throw new Error(`Failed to fetch job URL: ${response.status} ${response.statusText}`);
      }

      const contentType = response.headers.get("content-type") ?? "";
      const text = await response.text();
      if (!contentType.includes("html")) {
        return text;
      }

      const $ = cheerio.load(text);
      $("script, style, noscript, svg").remove();
      return $("body").text().replace(/\s+/g, " ").trim();
    }

    throw new Error("Either file or url is required.");
  }
}
