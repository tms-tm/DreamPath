import React from "react";
import type { copy } from "@/content/i18n/sections/resume";
import type { ResumeFields } from "@/content/resume-personas";
import { toLines } from "@/features/resume/model";

interface ResumePreviewProps {
  fields: ResumeFields;
  careerTitle: string;
  skills: string[];
  progressLine: string;
  text: (typeof copy)["en"];
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5 break-inside-avoid">
      <h3 className="text-xs font-bold uppercase tracking-wider text-primary border-b border-hairline pb-1">
        {title}
      </h3>
      {children}
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <Section title={title}>
      <ul className="list-disc pl-5 text-sm text-on-surface space-y-0.5">
        {items.map((item, index) => (
          <li key={index} className="break-words">
            {item}
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** The page that gets printed. Empty parts are left out. */
export function ResumePreview({
  fields,
  careerTitle,
  skills,
  progressLine,
  text,
}: ResumePreviewProps) {
  const contacts = [fields.school, fields.email, fields.phone].filter((value) => value.trim());

  return (
    <article className="resume-print rounded-2xl border border-hairline bg-surface-container-lowest p-6 sm:p-8 space-y-5">
      <header className="space-y-1">
        <h2 className="text-2xl font-extrabold text-on-surface break-words">
          {fields.name.trim() || text.namePlaceholder}
        </h2>
        {fields.headline.trim() && (
          <p className="text-sm font-semibold text-on-surface-variant break-words">
            {fields.headline}
          </p>
        )}
        {contacts.length > 0 && (
          <p className="text-xs text-on-surface-variant break-words">{contacts.join(" · ")}</p>
        )}
      </header>

      {fields.summary.trim() && (
        <Section title={text.headings.summary}>
          <p className="text-sm text-on-surface whitespace-pre-line break-words">
            {fields.summary}
          </p>
        </Section>
      )}
      {fields.education.trim() && (
        <Section title={text.headings.education}>
          <p className="text-sm text-on-surface break-words">{fields.education}</p>
        </Section>
      )}
      <Section title={text.headings.career}>
        <p className="text-sm text-on-surface">{careerTitle}</p>
      </Section>
      <List title={text.headings.skills} items={skills} />
      <List title={text.headings.achievements} items={toLines(fields.achievements)} />
      <List title={text.headings.activities} items={toLines(fields.activities)} />
      <List title={text.headings.languages} items={toLines(fields.languages)} />
      {progressLine && (
        <Section title={text.headings.progress}>
          <p className="text-sm text-on-surface">{progressLine}</p>
        </Section>
      )}
    </article>
  );
}
