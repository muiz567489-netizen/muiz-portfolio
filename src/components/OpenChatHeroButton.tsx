"use client";

import { MessageSquare } from "lucide-react";

export function OpenChatHeroButton() {
  return (
    <button
      type="button"
      onClick={() =>
        window.dispatchEvent(new CustomEvent("open-portfolio-chat"))
      }
      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
    >
      <MessageSquare
        className="h-4 w-4 text-sky-600 dark:text-sky-400"
        aria-hidden="true"
      />
      <span>Ask AI Assistant</span>
    </button>
  );
}
