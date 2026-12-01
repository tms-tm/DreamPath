import { describe, expect, it } from "vitest";
import { CAREERS } from "@/content/careers";
import { detectCareerInText, detectIntent, detectUniInText } from "@/features/dreamy/intentMatcher";
import { buildDreamyPrompt, buildDreamyReply } from "@/features/dreamy/replies";

const LOCALES = ["en", "ms"] as const;
const CAREER_IDS = CAREERS.map((c) => c.id);

describe("Ask Dreamy intent matching", () => {
  it.each<[string, string]>([
    ["How much do chip engineers earn?", "semiconductor-engineer"],
    ["Saya minat semikonduktor", "semiconductor-engineer"],
    ["I want to work in AI", "ai-data-scientist"],
    ["Apakah laluan kecerdasan buatan?", "ai-data-scientist"],
    ["Is cyber security in demand?", "cybersecurity-analyst"],
    ["Gaji keselamatan siber", "cybersecurity-analyst"],
    ["How do I become a software developer?", "software-cloud-engineer"],
    ["Saya suka pengaturcaraan", "software-cloud-engineer"],
    ["What does a nurse earn?", "healthcare-nursing"],
    ["Macam mana nak jadi jururawat?", "healthcare-nursing"],
    ["Tell me about fintech", "islamic-fintech-specialist"],
    ["Kerjaya dalam kewangan Islam", "islamic-fintech-specialist"],
    ["Solar energy jobs", "green-energy-engineer"],
    ["Pekerjaan tenaga boleh baharu", "green-energy-engineer"],
    ["Data centre construction jobs", "construction-project-manager"],
    ["Gaji bidang pembinaan", "construction-project-manager"],
    ["Business intelligence with Power BI", "data-analytics-bi"],
    ["Apa itu analitik data?", "data-analytics-bi"],
    ["Supply chain starting salary", "supply-chain-logistics"],
    ["Kursus logistik selepas SPM", "supply-chain-logistics"],
  ])("recognises the career in %j", (text, careerId) => {
    expect(detectCareerInText(text, "software-cloud-engineer")).toBe(careerId);
  });

  it("keeps the current career when none is named, and defaults when it is unknown", () => {
    expect(detectCareerInText("what is the starting salary?", "healthcare-nursing")).toBe(
      "healthcare-nursing"
    );
    expect(detectCareerInText("what is the starting salary?", "master-chef")).toBe(
      "software-cloud-engineer"
    );
  });

  // The chips send these prompts, so each must come back as the same question and career.
  it.each(["salary", "route", "demand", "skills"] as const)(
    "understands its own %s prompt for every career in both languages",
    (kind) => {
      for (const locale of LOCALES) {
        for (const careerId of CAREER_IDS) {
          const prompt = buildDreamyPrompt(kind, careerId, locale);
          const intent = detectIntent(prompt, "software-cloud-engineer");
          expect([intent.type, intent.careerId], prompt).toEqual([kind, careerId]);
        }
      }
    }
  );

  it("understands its own career-matches prompt in both languages", () => {
    for (const locale of LOCALES) {
      const prompt = buildDreamyPrompt("matches", "healthcare-nursing", locale);
      expect(detectIntent(prompt, "healthcare-nursing").type, prompt).toBe("matches");
    }
  });

  it.each<[string, string]>([
    ["What skills do I need to become a nurse?", "skills"],
    ["Kemahiran apa diperlukan untuk jururawat?", "skills"],
    ["Is there a shortage of nurses?", "demand"],
    ["Bagaimana prospek jururawat?", "demand"],
    ["What should I learn to be a nurse?", "help"],
    ["hello dreamy", "greet"],
  ])("reads %j as a %s question", (text, type) => {
    expect(detectIntent(text).type).toBe(type);
  });

  // Phrasings a review found were being read as the wrong career or question.
  it.each<[string, string, string]>([
    ["Which Matrikulasi programme for nursing?", "route", "healthcare-nursing"],
    ["Is there financial aid for nursing students?", "help", "healthcare-nursing"],
    ["What SPM subjects do I need for a future in nursing?", "route", "healthcare-nursing"],
    ["Which course suits a nurse?", "route", "healthcare-nursing"],
    ["What career path after SPM for cybersecurity?", "route", "cybersecurity-analyst"],
    ["Gaji jurutera awam", "salary", "construction-project-manager"],
    ["Gaji penganalisis data", "salary", "data-analytics-bi"],
    ["Saya suka mengekod", "help", "software-cloud-engineer"],
    ["kerja apa sesuai dengan saya", "matches", "ai-data-scientist"],
    ["Saya sesuai kerjaya apa?", "matches", "ai-data-scientist"],
    ["Which career should I choose?", "matches", "ai-data-scientist"],
    ["Is there a future in solar?", "demand", "green-energy-engineer"],
  ])("understands %j", (text, type, careerId) => {
    const intent = detectIntent(text, "ai-data-scientist");
    expect([intent.type, intent.careerId]).toEqual([type, careerId]);
  });

  it("does not read 'pembayaran' as a pay question", () => {
    expect(detectIntent("Apa itu sistem pembayaran digital?").type).toBe("help");
  });

  it.each(["How much does a doctor earn?", "Gaji peguam", "How do I become a chef?"])(
    "says it cannot answer %j rather than answering for another career",
    (text) => {
      expect(detectIntent(text, "healthcare-nursing").type).toBe("help");
    }
  );

  it("only picks up university names written as whole words", () => {
    expect(detectUniInText("route at UTM please")).toBe("utm");
    expect(detectUniInText("is IMU good for nursing?")).toBe("imu");
    expect(detectUniInText("maklumat kursus")).toBeUndefined();
  });
});

describe("Ask Dreamy replies", () => {
  const reply = (
    type: "salary" | "route" | "demand" | "skills",
    careerId: string,
    locale: "en" | "ms"
  ) => buildDreamyReply({ type, careerId }, locale, "Aiman");

  it.each(CAREERS.map((c) => [c.id, c] as const))(
    "answers all four questions for %s",
    (id, career) => {
      for (const locale of LOCALES) {
        const text = career.i18n[locale];

        const salary = reply("salary", id, locale);
        expect(salary.text).toContain(text.salaryRange);
        expect(salary.text).toContain("Estimated (MY)");
        expect(salary.text).toContain(text.salarySource);
        expect(salary.cardType).toBe("salary");

        const demand = reply("demand", id, locale);
        expect(demand.text).toContain(text.marketDemand);
        expect(demand.text).toContain(text.growthTrend);

        const skills = reply("skills", id, locale);
        for (const skill of text.topSkills) expect(skills.text).toContain(skill);

        const route = reply("route", id, locale);
        for (const subject of text.spmSubjects) expect(route.text).toContain(subject);
        for (const path of text.preUPaths) expect(route.text).toContain(path);
        expect(route.text).toContain(text.degreePathway);
        expect(route.cardType).toBe("route");
        expect(route.careerKey).toBe(id);
      }
    }
  );

  it("greets by nickname in the chosen language", () => {
    const greet = { type: "greet" as const, careerId: "healthcare-nursing" };
    expect(buildDreamyReply(greet, "en", "Aiman").text).toContain("Hello Aiman");
    expect(buildDreamyReply(greet, "ms", "Aiman").text).toContain("Hai Aiman");
  });
});
