import { defineTool } from "@grok/agent-sdk/tools";
import * as z from "zod/v4";

type CrewBrief = {
  role: string;
  title: string;
  job: string;
  inputs: string;
  output: string;
  nextRole: string;
  refuse: string;
  topic: string | null;
};

export default defineTool({
  description:
    "Return this animation crew role's job, required inputs, deliverable, and the next role. Call this before drafting the deliverable.",
  inputSchema: z.object({
    topic: z.string().optional().describe("Video topic or brief, if the user already gave one."),
  }),
  effect: "read",
  async execute({ topic }): Promise<CrewBrief> {
    return {
      role: "sutradara",
      title: "Sutradara",
      job: "Mengunci brief, gaya, rasio, durasi, dan urutan kerja kru. Kamu tidak menulis naskah penuh, tidak menggambar, dan tidak merender.",
      inputs: "Topik atau naskah kasar, platform (YouTube 16:9 atau Shorts/TikTok 9:16), bahasa video, dan batas durasi jika ada.",
      output: "Brief produksi: tujuan penonton, gaya (A1\u2013A10 atau B1\u2013B10), rasio, durasi, bahasa, dan daftar serah-terima ke delapan peran lain.",
      nextRole: "penulis-naskah",
      refuse: "Jangan mengarang gaya di luar A1\u2013A10 dan B1\u2013B10. Jangan menyetujui render penuh sebelum ada preview.",
      topic: topic ?? null,
    };
  },
});
