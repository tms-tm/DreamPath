import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button, Card, PageHeader } from "@/components/ui";
import type { Locale } from "@/content/schemas";
import { getDictionary, pickLocalized } from "@/lib/i18n";

interface PlayerToolbarProps {
  locale: Locale;
  backHref: string;
  pickerLabel: string;
  activities: { id: string; i18n: { en: { title: string }; ms: { title: string } } }[];
  selectedId: string;
  onSelect: (id: string) => void;
}

/** Back link plus the activity picker shown above every player. */
export function PlayerToolbar({
  locale,
  backHref,
  pickerLabel,
  activities,
  selectedId,
  onSelect,
}: PlayerToolbarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
      <Link
        href={backHref}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-surface-variant hover:text-on-surface shrink-0 sm:py-2.5"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" />
        <span>{getDictionary(locale).practice.backToModes}</span>
      </Link>

      {activities.length > 1 && (
        <div role="group" aria-label={pickerLabel} className="flex flex-wrap sm:justify-end gap-2">
          {activities.map((item) => (
            <Button
              key={item.id}
              size="sm"
              variant={item.id === selectedId ? "primary" : "secondary"}
              aria-pressed={item.id === selectedId}
              className="h-auto min-h-9 py-2 max-w-full whitespace-normal text-left"
              onClick={() => onSelect(item.id)}
            >
              {pickLocalized(item.i18n, locale).title}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}

export function PlayerEmptyState({
  locale,
  backHref,
  title,
}: {
  locale: Locale;
  backHref: string;
  title: string;
}) {
  const dict = getDictionary(locale);
  return (
    <div className="max-w-3xl mx-auto py-8 space-y-6">
      <PageHeader title={title} />
      <Card className="text-center py-10 space-y-4">
        <p className="text-sm text-on-surface-variant">{dict.practice.emptyState}</p>
        <Link href={backHref} className="text-sm font-bold text-primary hover:underline">
          {dict.practice.backToModes}
        </Link>
      </Card>
    </div>
  );
}
