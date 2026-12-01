"use client";

import React, { useLayoutEffect, useState } from "react";
import { LogOut, ShieldCheck, Trash2 } from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import { copy as settingsCopy } from "@/content/i18n/sections/settings";
import { copy as sharedCopy } from "@/content/i18n/sections/shared";
import { useSession } from "@/features/auth/useSession";
import { useProfileStore } from "@/features/profile/useProfileStore";
import { signOutAndRestart } from "@/features/settings/accountActions";
import { DeleteAccountModal } from "@/features/settings/DeleteAccountModal";
import { useLocale } from "@/lib/useLocale";

export function AccountCard() {
  const locale = useLocale();
  const t = settingsCopy[locale];
  const { isAuthenticated, isLoading } = useSession();
  const { nickname, educationLevel } = useProfileStore();

  const [showDetails, setShowDetails] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  // Next.js keeps this screen mounted after leaving it, so close the dialog on the way out.
  useLayoutEffect(() => () => setDeleteModalOpen(false), []);

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOutAndRestart(isAuthenticated);
  };

  return (
    <Card className="space-y-4">
      <h2 className="text-base font-bold text-on-surface">{t.accountTitle}</h2>

      <div className="border border-hairline rounded-xl bg-surface-container-low divide-y divide-hairline overflow-hidden">
        <div className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0 flex-1 basis-48">
              <div className="w-9 h-9 rounded-xl bg-secondary-container text-on-secondary-fixed flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-on-surface">{t.identity}</span>
                  {!isLoading && (
                    <Badge variant="sage">{isAuthenticated ? t.cloudSynced : t.localMode}</Badge>
                  )}
                </div>
                <p className="text-xs text-on-surface-variant mt-0.5">{t.identityHint}</p>
              </div>
            </div>
            <Button
              variant="secondary"
              size="sm"
              aria-expanded={showDetails}
              onClick={() => setShowDetails(!showDetails)}
            >
              {showDetails ? t.hide : t.view}
            </Button>
          </div>

          {showDetails && (
            <dl className="mt-3 pt-3 border-t border-hairline text-xs space-y-1.5">
              <div className="flex justify-between items-center gap-3">
                <dt className="text-on-surface-variant">{t.nickname}</dt>
                <dd className="font-semibold text-on-surface break-all">{nickname}</dd>
              </div>
              <div className="flex justify-between items-center gap-3">
                <dt className="text-on-surface-variant">{t.educationLevel}</dt>
                <dd className="font-semibold text-on-surface">
                  {sharedCopy[locale].formLevels[educationLevel]}
                </dd>
              </div>
            </dl>
          )}
        </div>

        <div className="p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleSignOut}
              disabled={isLoading || signingOut}
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>{signingOut ? t.signingOut : t.signOut}</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => setDeleteModalOpen(true)}
              disabled={isLoading || signingOut}
              className="text-error border-error/30 hover:bg-error-container"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>{isAuthenticated ? t.deleteAccount : t.deleteLocal}</span>
            </Button>
          </div>
          {!isLoading && (
            <p className="text-xs text-on-surface-variant">
              {isAuthenticated ? t.signOutCloudHint : t.signOutLocalHint}
            </p>
          )}
        </div>
      </div>

      <DeleteAccountModal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        isSupabaseSession={isAuthenticated}
      />
    </Card>
  );
}
