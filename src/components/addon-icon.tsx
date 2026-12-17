import type { ReactNode } from "react";

/** Stroke icons adapted from Lucide (ISC). The add-on title is the accessible name. */
export type AddonIconId = "recording" | "guide" | "module";

function IconFrame({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

function Recording() {
  return (
    <IconFrame>
      <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
      <rect x="2" y="6" width="14" height="12" rx="2" />
    </IconFrame>
  );
}

function Guide() {
  return (
    <IconFrame>
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </IconFrame>
  );
}

function Module() {
  return (
    <IconFrame>
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
    </IconFrame>
  );
}

const icons = {
  recording: Recording,
  guide: Guide,
  module: Module,
} as const;

export function AddonIcon({ id }: { id: AddonIconId }) {
  const Icon = icons[id];
  return (
    <span className="service-icon" aria-hidden="true">
      <Icon />
    </span>
  );
}
