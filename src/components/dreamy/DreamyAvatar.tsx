import React from "react";
import { cn } from "@/lib/utils";

const AVATAR_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCApHTOEso7S_JubzZh0y8FbAV0RbvATwViv1SXSJ8CwfAv0XYEs54GWpXHRDjH84_U0chGcrNGyCM2qdPUpH1-6gWIdNeb1tJeI_1jzMqLJkWRmyLWav4QszZqNHcptOt_p_geJZsS0AsvbQjU9epb9Y2ncnCIUSB2EF3UYKT40h18Zwc5tdY479xjk_AX9Kcgu62-gsc2bMKnNTZkSZxT98T3quOTuq7jY2JAzpLb1GchvYqKgtSx";

/** Dreamy's small round picture. It sits next to the name, so it needs no description. */
export function DreamyAvatar({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full bg-primary-container items-center justify-center p-0.5 shadow-soft shrink-0",
        className
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={AVATAR_URL} alt="" className="w-4/5 h-4/5 object-contain" />
    </span>
  );
}
