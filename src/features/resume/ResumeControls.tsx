import React from "react";
import { Mail, Phone, Plus, Sparkles, X } from "lucide-react";
import type { copy } from "@/content/i18n/sections/resume";
import type { ResumeFields } from "@/content/resume-personas";
import { SUMMARY_LIMIT } from "@/features/resume/model";
import type { Entry, ResumeDraft, SkillGroup } from "@/features/resume/useResumeDraft";

type Text = (typeof copy)["en"];

const CARD = "bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col gap-4";
const CARD_HEAD = "flex items-center justify-between pb-2 border-b border-slate-200";
const CARD_TITLE = "text-base font-semibold text-slate-800";
const INPUT =
  "w-full px-3.5 py-2.5 bg-slate-50/50 text-slate-800 rounded-xl text-xs border border-slate-200 focus-visible:outline-none! focus:ring-2 focus:ring-blue-300/40 focus:border-blue-300 transition-all";
const LINK_BUTTON =
  "self-start text-blue-600 hover:text-blue-800 hover:underline text-xs font-semibold flex items-center gap-1 pt-1 cursor-pointer";
const ITEM = "p-3.5 rounded-xl bg-slate-50/50 border border-slate-200 flex flex-col gap-2.5";

const sliderTrack = (level: number) => {
  const percent = ((level - 1) / 4) * 100;
  return `linear-gradient(to right, #93c5fd 0%, #93c5fd ${percent}%, #e2e8f0 ${percent}%, #e2e8f0 100%)`;
};

function Field({
  id,
  label,
  draft,
  text,
}: {
  id: keyof ResumeFields;
  label?: string;
  draft: ResumeDraft;
  text: Text;
}) {
  return (
    <label className="text-xs text-slate-800 flex flex-col gap-1.5">
      <span className="font-semibold text-slate-800">{label ?? text.fields[id].label}</span>
      <input
        type="text"
        autoComplete="off"
        value={draft.fields[id]}
        placeholder={text.fields[id].placeholder}
        onChange={(e) => draft.setField(id, e.target.value)}
        className={INPUT}
      />
    </label>
  );
}

function Switch({
  checked,
  label,
  onChange,
}: {
  checked: boolean;
  label: string;
  onChange: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`w-10 h-6 rounded-full p-0.5 flex items-center transition-colors cursor-pointer shrink-0 ${
        checked ? "bg-blue-400 justify-end" : "bg-slate-200 justify-start"
      }`}
    >
      <span className="w-5 h-5 bg-white rounded-full shadow-xs transform transition-transform"></span>
    </button>
  );
}

function Slider({
  level,
  label,
  onChange,
}: {
  level: number;
  label: string;
  onChange: (level: number) => void;
}) {
  return (
    <div className="w-full px-0.5">
      <input
        type="range"
        min={1}
        max={5}
        step={1}
        value={level}
        aria-label={label}
        style={{ ["--track-bg" as string]: sliderTrack(level) }}
        onChange={(e) => onChange(Number(e.target.value))}
        className="custom-slider w-full"
      />
    </div>
  );
}

function EntryCard({
  title,
  entries,
  onChange,
  text,
}: {
  title: string;
  entries: Entry[];
  onChange: (entries: Entry[]) => void;
  text: Text;
}) {
  const update = (index: number, change: Partial<Entry>) =>
    onChange(entries.map((entry, i) => (i === index ? { ...entry, ...change } : entry)));

  return (
    <div className={CARD}>
      <div className={CARD_HEAD}>
        <h2 className={CARD_TITLE}>{title}</h2>
      </div>
      <div className="flex flex-col gap-3">
        {entries.map((entry, index) => (
          <div
            key={index}
            className="p-3.5 bg-slate-50/50 border border-slate-200 rounded-xl flex items-start gap-3"
          >
            <div className="flex-1 min-w-0 flex flex-col gap-1">
              <input
                type="text"
                autoComplete="off"
                value={entry.title}
                aria-label={`${title}: ${text.newEntry}`}
                placeholder={text.newEntry}
                onChange={(e) => update(index, { title: e.target.value })}
                className="w-full bg-transparent text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none"
              />
              <input
                type="text"
                autoComplete="off"
                value={entry.detail}
                aria-label={`${title}: ${text.detail}`}
                placeholder={text.detail}
                onChange={(e) => update(index, { detail: e.target.value })}
                className="w-full bg-transparent text-[11px] text-slate-500 placeholder-slate-400 focus:outline-none"
              />
            </div>
            <button
              type="button"
              aria-label={text.remove}
              onClick={() => onChange(entries.filter((_, i) => i !== index))}
              className="text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...entries, { title: "", detail: "" }])}
          className={LINK_BUTTON}
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{text.addAnother}</span>
        </button>
      </div>
    </div>
  );
}

function SkillList({ group, draft, text }: { group: SkillGroup; draft: ResumeDraft; text: Text }) {
  const title = group === "technical" ? text.technicalSkills : text.softSkills;
  return (
    <div className="flex flex-col gap-3">
      <span className="text-xs text-slate-500 font-semibold">{title}</span>
      <div className="flex flex-col gap-4">
        {draft.skills
          .filter((skill) => skill.group === group)
          .map((skill) => (
            <div key={skill.id} className={ITEM}>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <input
                    type="checkbox"
                    checked={skill.enabled}
                    aria-label={skill.name || text.addSkill}
                    onChange={() => draft.setSkill(skill.id, { enabled: !skill.enabled })}
                    className="w-4 h-4 rounded accent-blue-400 cursor-pointer"
                  />
                  {skill.custom ? (
                    <input
                      type="text"
                      autoComplete="off"
                      value={skill.name}
                      placeholder={text.newEntry}
                      aria-label={text.addSkill}
                      onChange={(e) => draft.setSkill(skill.id, { name: e.target.value })}
                      className="min-w-0 bg-transparent text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none"
                    />
                  ) : (
                    <span className="text-xs text-slate-800 font-semibold">{skill.name}</span>
                  )}
                </div>
                <span className="text-xs font-semibold text-blue-900">
                  {text.levels[skill.level - 1]}
                </span>
              </div>
              <Slider
                level={skill.level}
                label={skill.name || text.addSkill}
                onChange={(level) => draft.setSkill(skill.id, { level })}
              />
            </div>
          ))}
      </div>
    </div>
  );
}

/** The left column: everything the student can type or switch on and off. */
export function ResumeControls({
  draft,
  careerTitle,
  text,
}: {
  draft: ResumeDraft;
  careerTitle: string;
  text: Text;
}) {
  const { fields } = draft;
  const initial = fields.name.trim().charAt(0).toUpperCase() || "D";

  const contactRow = (
    key: "email" | "phone",
    Icon: typeof Mail,
    shown: boolean,
    toggle: () => void
  ) => (
    <div
      className={`flex items-center justify-between w-full px-3.5 py-1.5 bg-slate-50/50 rounded-xl border border-slate-200 focus-within:border-blue-300 focus-within:ring-2 focus-within:ring-blue-300/20 transition-all ${
        !shown ? "opacity-50" : ""
      }`}
    >
      <div className="flex items-center gap-2.5 flex-1 min-w-0 pr-3">
        <Icon className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
        <input
          type="text"
          autoComplete="off"
          disabled={!shown}
          value={fields[key]}
          aria-label={text.fields[key].label}
          placeholder={text.fields[key].placeholder}
          onChange={(e) => draft.setField(key, e.target.value)}
          className="w-full bg-transparent text-slate-800 placeholder-slate-400 text-xs focus-visible:outline-none!"
        />
      </div>
      <Switch
        checked={shown}
        label={`${text.showOnResume}: ${text.fields[key].label}`}
        onChange={toggle}
      />
    </div>
  );

  return (
    <div className="lg:col-span-5 flex flex-col gap-6 print:hidden">
      {/* Card 1: Personal Details */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
        <div className={CARD_HEAD}>
          <h2 className={CARD_TITLE}>{text.personalDetails}</h2>
        </div>
        <div className="flex flex-col gap-4">
          <Field id="name" draft={draft} text={text} />
          <Field id="headline" draft={draft} text={text} />
          <Field id="school" draft={draft} text={text} />
          <Field id="location" draft={draft} text={text} />

          {/* Photo & Contact Block */}
          <div className="flex flex-col gap-5 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {draft.photo ? (
                  // A picture chosen from this device, shown without uploading it.
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    alt={fields.name}
                    src={draft.photo}
                    className="w-[72px] h-[72px] rounded-full object-cover border-2 border-blue-200 shadow-sm shrink-0"
                  />
                ) : (
                  <span className="w-[72px] h-[72px] rounded-full bg-blue-100 text-blue-900 text-2xl font-bold flex items-center justify-center border-2 border-blue-200 shadow-sm shrink-0">
                    {initial}
                  </span>
                )}
                <div className="flex flex-col items-start gap-1">
                  <label className="px-3.5 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 text-xs font-semibold transition-colors shadow-sm cursor-pointer focus-within:ring-2 focus-within:ring-blue-300">
                    <span>{text.photoChange}</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onload = () => draft.patch({ photo: String(reader.result) });
                        reader.readAsDataURL(file);
                      }}
                    />
                  </label>
                  <span className="text-[11px] text-slate-500">{text.photoHint}</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span className="text-xs font-medium text-slate-500">{text.showOnResume}</span>
                <Switch
                  checked={draft.showPhoto}
                  label={text.showOnResume}
                  onChange={() => draft.patch({ showPhoto: !draft.showPhoto })}
                />
              </div>
            </div>

            <div className="border-t border-slate-200 pt-3">
              <h3 className="text-xs font-semibold text-slate-800 mb-3">{text.contactOptional}</h3>
              <div className="flex flex-col gap-3">
                {contactRow("email", Mail, draft.showEmail, () =>
                  draft.patch({ showEmail: !draft.showEmail })
                )}
                {contactRow("phone", Phone, draft.showPhone, () =>
                  draft.patch({ showPhone: !draft.showPhone })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2: Summary */}
      <div className={CARD}>
        <div className={CARD_HEAD}>
          <h2 className={CARD_TITLE}>{text.headings.summary}</h2>
          <button
            type="button"
            onClick={() => draft.setField("summary", text.suggestedSummary(careerTitle))}
            className="text-blue-600 hover:text-blue-800 hover:underline text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>{text.suggest}</span>
          </button>
        </div>
        <div className="flex flex-col gap-2">
          <textarea
            value={fields.summary}
            maxLength={SUMMARY_LIMIT}
            autoComplete="off"
            aria-label={text.headings.summary}
            placeholder={text.fields.summary.placeholder}
            onChange={(e) => draft.setField("summary", e.target.value)}
            className={`${INPUT} h-24 resize-none leading-relaxed`}
          />
          <div className="flex justify-end">
            <span className="text-[11px] text-slate-500 font-medium">
              {fields.summary.length} / {SUMMARY_LIMIT}
            </span>
          </div>
        </div>
      </div>

      {/* Card 3: Education */}
      <div className={CARD}>
        <div className={CARD_HEAD}>
          <h2 className={CARD_TITLE}>{text.educationCard}</h2>
        </div>
        <div className="flex flex-col gap-3.5">
          <Field id="school" draft={draft} text={text} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Field id="education" label={text.programme} draft={draft} text={text} />
            <Field id="gradYear" draft={draft} text={text} />
          </div>
        </div>
      </div>

      {/* Card 4: Skills with Draggable Skill Bars */}
      <div className={CARD}>
        <div className={CARD_HEAD}>
          <div className="flex items-center gap-2">
            <h2 className={CARD_TITLE}>{text.headings.skills}</h2>
            <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 text-[11px] font-semibold">
              {text.fromDreamPath}
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <SkillList group="technical" draft={draft} text={text} />
          <SkillList group="soft" draft={draft} text={text} />
          <button type="button" onClick={() => draft.addSkill("technical")} className={LINK_BUTTON}>
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{text.addSkill}</span>
          </button>
        </div>
      </div>

      {/* Cards 5 and 6: Activities and Awards */}
      <EntryCard
        title={text.headings.activities}
        entries={draft.activities}
        onChange={(activities) => draft.patch({ activities })}
        text={text}
      />
      <EntryCard
        title={text.headings.achievements}
        entries={draft.achievements}
        onChange={(achievements) => draft.patch({ achievements })}
        text={text}
      />

      {/* Card 7: Languages with Draggable Range Bars */}
      <div className={CARD}>
        <div className={CARD_HEAD}>
          <h2 className={CARD_TITLE}>{text.headings.languages}</h2>
        </div>
        <div className="flex flex-col gap-4">
          {draft.languages.map((language, index) => {
            const update = (change: Partial<typeof language>) =>
              draft.patch({
                languages: draft.languages.map((item, i) =>
                  i === index ? { ...item, ...change } : item
                ),
              });
            return (
              <div key={index} className={ITEM}>
                <div className="flex items-center justify-between gap-3">
                  <input
                    type="text"
                    autoComplete="off"
                    value={language.name}
                    placeholder={text.newEntry}
                    aria-label={text.headings.languages}
                    onChange={(e) => update({ name: e.target.value })}
                    className="min-w-0 flex-1 bg-transparent text-xs font-semibold text-slate-800 placeholder-slate-400 focus:outline-none"
                  />
                  <span className="text-xs font-semibold text-blue-900">
                    {text.languageLevels[language.level - 1]}
                  </span>
                  <button
                    type="button"
                    aria-label={text.remove}
                    onClick={() =>
                      draft.patch({ languages: draft.languages.filter((_, i) => i !== index) })
                    }
                    className="text-slate-400 hover:text-slate-700 cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
                <Slider
                  level={language.level}
                  label={language.name || text.headings.languages}
                  onChange={(level) => update({ level })}
                />
              </div>
            );
          })}
          <button
            type="button"
            onClick={() => draft.patch({ languages: [...draft.languages, { name: "", level: 3 }] })}
            className={LINK_BUTTON}
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{text.addAnother}</span>
          </button>
        </div>
      </div>

      <div className="px-2 py-1 text-slate-500 text-[11px]">{text.paperSize}</div>
    </div>
  );
}
