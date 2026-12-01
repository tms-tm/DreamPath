"use client";

import React, { useState } from "react";
import Link from "next/link";
import { copy } from "@/content/i18n/sections/notifications";
import type { NotificationKind } from "@/features/notifications/logic";
import { useNotifications } from "@/features/notifications/useNotifications";
import { useLocale } from "@/lib/useLocale";

type Category = "learn" | "scenario" | "progress";
type Filter = "all" | "unread" | Category;

const CATEGORY: Record<NotificationKind, Category> = {
  lesson: "learn",
  quiz: "learn",
  scenario: "scenario",
  quest: "progress",
  level: "progress",
  careerDone: "progress",
};

const BADGE_STYLE: Record<Category, string> = {
  learn: "bg-notice-blue-bg text-notice-blue",
  scenario: "bg-notice-amber-bg text-notice-amber",
  progress: "bg-notice-green-bg text-notice-green",
};

const TAB_BASE =
  "px-4 py-1.5 rounded-full text-xs font-bold transition-colors shrink-0 cursor-pointer";
const TAB_ON = "bg-notice-tab text-notice-tab-ink";
const TAB_OFF =
  "bg-notice-card/70 border border-notice-tab-line text-notice-tab-text hover:bg-notice-card";

export function NotificationsView() {
  const locale = useLocale();
  const text = copy[locale];
  const { items, markRead } = useNotifications();
  const [filter, setFilter] = useState<Filter>("all");

  const unread = items.filter((item) => item.unread);
  const count = (category: Category) =>
    items.filter((item) => CATEGORY[item.kind] === category).length;
  const filteredItems = items.filter((item) => {
    if (filter === "all") return true;
    if (filter === "unread") return item.unread;
    return CATEGORY[item.kind] === filter;
  });

  return (
    <div className="max-w-6xl w-full mx-auto space-y-7 pb-24 animate-fade-in py-2">
      {/* Header Title & Action Controls */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-notice-ink">{text.title}</h1>
          <p className="text-sm text-notice-muted mt-1 font-medium">{text.subtitle}</p>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            disabled={unread.length === 0}
            onClick={() => markRead(unread.map((item) => item.id))}
            className="text-sm font-semibold text-notice-action hover:text-notice-ink transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-default"
          >
            {text.markAllRead}
          </button>
        </div>
      </section>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <button
          type="button"
          aria-pressed={filter === "all"}
          onClick={() => setFilter("all")}
          className={`${TAB_BASE} ${filter === "all" ? TAB_ON : TAB_OFF}`}
        >
          {text.all} ({items.length})
        </button>
        <button
          type="button"
          aria-pressed={filter === "unread"}
          onClick={() => setFilter("unread")}
          className={`flex items-center gap-2 ${TAB_BASE} ${filter === "unread" ? TAB_ON : TAB_OFF}`}
        >
          <span className="w-2 h-2 rounded-full bg-notice-dot"></span>
          <span>
            {text.unread} ( {unread.length} )
          </span>
        </button>
        {(["learn", "scenario", "progress"] as const).map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
            className={`${TAB_BASE} ${filter === category ? TAB_ON : TAB_OFF}`}
          >
            {text.categories[category]} ({count(category)})
          </button>
        ))}
      </div>

      {/* Alert Notification Cards Feed */}
      <section className="space-y-4">
        {filteredItems.length === 0 && (
          <p className="bg-notice-card rounded-2xl p-6 border border-notice-line text-sm text-notice-body text-center">
            {filter === "unread" ? text.emptyUnread : text.emptyAll}
          </p>
        )}
        {filteredItems.map((item, index) => {
          const kind = text.kinds[item.kind];
          const detail = item.activityTitle?.[locale] ?? String(item.level ?? "");
          return (
            <article
              key={item.id}
              className="bg-notice-card rounded-2xl p-6 border border-notice-line shadow-xs hover:border-notice-line-hover transition-all flex flex-col md:flex-row md:items-center justify-between gap-5"
            >
              <div className="space-y-2.5 max-w-3xl">
                {/* Badges line */}
                <div className="flex items-center gap-2.5">
                  {item.unread && (
                    <span className="w-2.5 h-2.5 rounded-full bg-notice-blue shrink-0"></span>
                  )}
                  <span
                    className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${BADGE_STYLE[CATEGORY[item.kind]]}`}
                  >
                    {kind.label}
                  </span>
                  <span className="text-xs font-medium text-notice-time">
                    {item.unread ? text.newBadge : text.readBadge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-notice-ink tracking-tight">
                  {kind.title(detail)}
                </h3>

                {/* Description */}
                <p className="text-xs md:text-sm text-notice-body leading-relaxed font-normal">
                  {kind.body}
                </p>
              </div>

              {/* Action Button */}
              <div className="shrink-0 self-start md:self-center">
                <Link
                  href={item.href}
                  onClick={() => markRead([item.id])}
                  className={
                    index === 0
                      ? "inline-block px-5 py-2.5 bg-notice-button text-notice-button-ink text-xs font-bold rounded-xl hover:bg-notice-button-hover transition-all shadow-xs"
                      : "inline-block px-4 py-2 border border-notice-button-line text-notice-button text-xs font-bold rounded-xl hover:bg-notice-card-hover transition-all"
                  }
                >
                  {kind.action}
                </Link>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}
