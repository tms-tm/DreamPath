import { describe, expect, it } from "vitest";
import { PERSONA_EMAILS, RESUME_PERSONAS } from "@/content/resume-personas";
import { findPersona, toLines } from "@/features/resume/model";

describe("resume personas", () => {
  it("prefills dummy accounts by email and the local Demo Student by nickname", () => {
    expect(findPersona({ accountEmail: "Tester.Form3@dreampath.example", nickname: "x" })).toBe(
      "form3"
    );
    expect(findPersona({ accountEmail: null, nickname: "Demo Student" })).toBe("demo");
  });

  it("starts a student's own account blank, whatever the nickname", () => {
    expect(findPersona({ accountEmail: "me@school.test", nickname: "Demo Student" })).toBeNull();
    expect(findPersona({ accountEmail: null, nickname: "Aiman" })).toBeNull();
  });

  it("uses only fictional contact details", () => {
    for (const persona of Object.values(RESUME_PERSONAS)) {
      for (const fields of Object.values(persona)) {
        expect(fields.email in PERSONA_EMAILS).toBe(true);
        expect(fields.phone.startsWith("000-")).toBe(true);
      }
    }
  });

  it("turns typed text into list entries, ignoring blank lines", () => {
    expect(toLines(" Chess club \n\nFutsal\n")).toEqual(["Chess club", "Futsal"]);
  });
});
