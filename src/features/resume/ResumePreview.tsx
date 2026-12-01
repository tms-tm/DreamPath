import React, { useState } from "react";
import { BadgeCheck, ZoomIn, ZoomOut } from "lucide-react";
import type { copy } from "@/content/i18n/sections/resume";
import type { Entry, ResumeDraft } from "@/features/resume/useResumeDraft";

type Text = (typeof copy)["en"];

const SECTION_TITLE =
  "text-xs font-bold tracking-widest text-slate-900 uppercase border-b border-slate-200 pb-1.5";
const ZOOM_STEPS = [0.8, 0.9, 1, 1.1, 1.2];

function Bar({ label, level }: { label: string; level: number }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="font-medium text-xs text-slate-800 break-words min-w-0">{label}</span>
      <div className="w-36 max-w-[40%] shrink-0 rounded-full bg-slate-200 h-[5px]">
        <div
          className="h-full rounded-full bg-blue-400 transition-all duration-200"
          style={{ width: `${level * 20}%` }}
        />
      </div>
    </div>
  );
}

function EntrySection({ title, entries }: { title: string; entries: Entry[] }) {
  const filled = entries.filter((entry) => entry.title.trim());
  if (filled.length === 0) return null;
  return (
    <div className="flex flex-col gap-2 break-inside-avoid">
      <h2 className={SECTION_TITLE}>{title}</h2>
      <ul className="flex flex-col gap-1 pt-1 text-xs text-slate-800 list-disc list-inside">
        {filled.map((entry, index) => (
          <li key={index} className="break-words">
            <span className="font-bold text-slate-900">{entry.title}</span>
            {entry.detail.trim() && ` — ${entry.detail}`}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The right column: the A4 sheet that gets printed. Empty parts are left out. */
export function ResumePreview({
  draft,
  careerTitle,
  progressLine,
  text,
}: {
  draft: ResumeDraft;
  careerTitle: string;
  progressLine: string;
  text: Text;
}) {
  const [zoomStep, setZoomStep] = useState(2);
  const { fields } = draft;
  const contacts = [
    fields.location,
    draft.showEmail ? fields.email : "",
    draft.showPhone ? fields.phone : "",
  ].filter((value) => value.trim());
  const skills = draft.skills.filter((skill) => skill.enabled && skill.name.trim());
  const languages = draft.languages.filter((language) => language.name.trim());

  return (
    <div className="lg:col-span-7 flex flex-col items-center">
      {/* Realistic Workbench Mat & Toolbar */}
      <div className="w-full bg-slate-50/70 border border-slate-200 rounded-3xl p-5 md:p-8 flex flex-col items-center relative shadow-sm">
        <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-4 px-2 print:hidden">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-rose-400/80"></span>
            <span className="w-3 h-3 rounded-full bg-amber-400/80"></span>
            <span className="w-3 h-3 rounded-full bg-emerald-400/80"></span>
            <span className="ml-2 text-[10px] text-slate-500 tracking-wider uppercase font-semibold">
              {text.livePreview}
            </span>
          </div>
          <div className="flex items-center gap-2 bg-white border border-slate-200 px-3 py-1.5 rounded-full shadow-sm text-slate-500 text-xs font-semibold">
            <button
              type="button"
              aria-label={text.zoomOut}
              disabled={zoomStep === 0}
              onClick={() => setZoomStep(zoomStep - 1)}
              className="hover:text-blue-600 flex items-center cursor-pointer disabled:opacity-40"
            >
              <ZoomOut className="w-4 h-4" aria-hidden="true" />
            </button>
            <span className="font-bold text-slate-800 text-[11px]">
              {Math.round(ZOOM_STEPS[zoomStep] * 100)}%
            </span>
            <button
              type="button"
              aria-label={text.zoomIn}
              disabled={zoomStep === ZOOM_STEPS.length - 1}
              onClick={() => setZoomStep(zoomStep + 1)}
              className="hover:text-blue-600 flex items-center cursor-pointer disabled:opacity-40"
            >
              <ZoomIn className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* The A4 Sheet Simulation Card */}
        <div
          style={{ zoom: ZOOM_STEPS[zoomStep] }}
          className="resume-print resume-paper w-full max-w-[620px] bg-white text-slate-900 border border-slate-200 rounded-2xl shadow-card p-6 md:p-8 flex flex-col gap-6 transition-all duration-300"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-4 pb-5 border-b border-slate-200">
            <div className="flex flex-col items-start text-left min-w-0">
              <h1 className="text-2xl font-bold text-slate-900 tracking-wide uppercase break-words">
                {fields.name.trim() || text.namePlaceholder}
              </h1>
              {fields.headline.trim() && (
                <p className="text-sm text-blue-900 font-semibold mt-1 break-words">
                  {fields.headline}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1 text-slate-600 text-xs">
                {contacts.map((contact, index) => (
                  <React.Fragment key={index}>
                    {index > 0 && <span className="text-slate-300">·</span>}
                    <span className="break-all">{contact}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>

            {draft.showPhoto && draft.photo && (
              // A picture chosen from this device, shown without uploading it.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                alt={fields.name}
                src={draft.photo}
                className="shrink-0 w-[90px] h-[90px] rounded-xl shadow-sm border border-slate-200 object-cover"
              />
            )}
          </div>

          {fields.summary.trim() && (
            <div className="flex flex-col gap-2 pt-1">
              <h2 className={SECTION_TITLE}>{text.headings.summary}</h2>
              <p className="text-xs text-slate-800 leading-relaxed pt-1 break-words">
                {fields.summary}
              </p>
            </div>
          )}

          {(fields.school.trim() || fields.education.trim()) && (
            <div className="flex flex-col gap-2">
              <h2 className={SECTION_TITLE}>{text.headings.education}</h2>
              <div className="flex flex-col gap-1 pt-1">
                <div className="flex items-center justify-between gap-3 text-xs text-slate-900">
                  <span className="font-bold break-words min-w-0">{fields.school}</span>
                  {fields.gradYear.trim() && (
                    <span className="text-slate-600 shrink-0">
                      {text.expected} {fields.gradYear}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-600">{fields.education}</p>
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <h2 className={SECTION_TITLE}>{text.headings.career}</h2>
            <p className="text-xs text-slate-800 pt-1">{careerTitle}</p>
          </div>

          {skills.length > 0 && (
            <div className="flex flex-col gap-2 break-inside-avoid">
              <h2 className={SECTION_TITLE}>{text.headings.skills}</h2>
              <div className="flex flex-col gap-3 pt-1 text-xs text-slate-900">
                {(["technical", "soft"] as const).map((group) => {
                  const inGroup = skills.filter((skill) => skill.group === group);
                  if (inGroup.length === 0) return null;
                  return (
                    <div key={group}>
                      <div className="text-[11px] uppercase tracking-wider text-slate-600 font-bold mb-1.5">
                        {group === "technical" ? text.technicalSkills : text.softSkills}
                      </div>
                      <div className="flex flex-col gap-2">
                        {inGroup.map((skill) => (
                          <Bar key={skill.id} label={skill.name} level={skill.level} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <EntrySection title={text.headings.activities} entries={draft.activities} />
          <EntrySection title={text.headings.achievements} entries={draft.achievements} />

          {languages.length > 0 && (
            <div className="flex flex-col gap-2 break-inside-avoid">
              <h2 className={SECTION_TITLE}>{text.headings.languages}</h2>
              <div className="flex flex-col gap-2 pt-1 text-xs text-slate-900">
                {languages.map((language, index) => (
                  <Bar
                    key={index}
                    label={`${language.name} (${text.languageLevels[language.level - 1]})`}
                    level={language.level}
                  />
                ))}
              </div>
            </div>
          )}

          {draft.includeProgress && progressLine && (
            <div className="flex flex-col gap-2 pt-2 border-t border-slate-200">
              <h2 className={SECTION_TITLE}>{text.headings.progress}</h2>
              <div className="flex items-center gap-2 text-xs text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                <BadgeCheck className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                <span className="font-semibold text-slate-900">{progressLine}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
