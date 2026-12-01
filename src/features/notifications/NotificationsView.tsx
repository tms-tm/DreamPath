"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCheck,
  HelpCircle,
  PartyPopper,
  Play,
  TrendingUp,
  Zap,
} from "lucide-react";
import { Badge, Button, Card, PageHeader } from "@/components/ui";
import { copy } from "@/content/i18n/sections/notifications";
import type { NotificationKind } from "@/features/notifications/logic";
import { useNotifications } from "@/features/notifications/useNotifications";
import { useLocale } from "@/lib/useLocale";

const ICONS: Record<NotificationKind, typeof BookOpen> = {
  lesson: BookOpen,
  quiz: HelpCircle,
  scenario: Play,
  quest: Zap,
  level: TrendingUp,
  careerDone: PartyPopper,
};

export function NotificationsView() {
  const locale = useLocale();
  const text = copy[locale];
  const { items, markRead } = useNotifications();
  const [unreadOnly, setUnreadOnly] = useState(false);

  const unread = items.filter((item) => item.unread);
  const visible = unreadOnly ? unread : items;

  return (
    <div className="max-w-3xl w-full mx-auto space-y-6 pb-24 py-2 animate-fade-in">
      <PageHeader
        title={text.title}
        subtitle={text.subtitle}
        action={
          <Button
            variant="secondary"
            size="sm"
            disabled={unread.length === 0}
            onClick={() => markRead(unread.map((item) => item.id))}
          >
            <CheckCheck className="w-4 h-4" aria-hidden="true" />
            <span>{text.markAllRead}</span>
          </Button>
        }
      />

      <div className="flex gap-2">
        <Button
          size="sm"
          variant={unreadOnly ? "secondary" : "primary"}
          aria-pressed={!unreadOnly}
          onClick={() => setUnreadOnly(false)}
        >
          {text.all} ({items.length})
        </Button>
        <Button
          size="sm"
          variant={unreadOnly ? "primary" : "secondary"}
          aria-pressed={unreadOnly}
          onClick={() => setUnreadOnly(true)}
        >
          {text.unread} ({unread.length})
        </Button>
      </div>

      {visible.length === 0 ? (
        <Card className="text-center py-10 text-sm text-on-surface-variant">
          {unreadOnly ? text.emptyUnread : text.emptyAll}
        </Card>
      ) : (
        <ul className="space-y-3">
          {visible.map((item) => {
            const kind = text.kinds[item.kind];
            const Icon = ICONS[item.kind];
            const detail = item.activityTitle?.[locale] ?? String(item.level ?? "");
            return (
              <li key={item.id}>
                <Card className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-container text-on-primary-fixed flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="neutral">{kind.label}</Badge>
                      {item.unread && <Badge variant="sky">{text.newBadge}</Badge>}
                    </div>
                    <h2 className="text-sm font-bold text-on-surface break-words">
                      {kind.title(detail)}
                    </h2>
                    <p className="text-xs text-on-surface-variant">{kind.body}</p>
                    <Link
                      href={item.href}
                      onClick={() => markRead([item.id])}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
                    >
                      <span>{kind.action}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
