"use client";

import { useCallback, useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import type { ChatPanel } from "@/components/chat-panel";

// Only the button ships with every page. The panel, its animation library and its answers load on first open.
export function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [Panel, setPanel] = useState<typeof ChatPanel | null>(null);
  const button = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    button.current?.focus();
  }, []);

  const toggle = () => {
    setOpen(!open);
    if (!open && !Panel) {
      import("@/components/chat-panel").then((m) => setPanel(() => m.ChatPanel)).catch(() => setOpen(false)); // offline: the button can be tried again
    }
  };

  return (
    <>
      {Panel && <Panel open={open} onClose={close} />}

      <button
        ref={button}
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? "Close assistant" : "Open site assistant"}
        title={open ? "Close" : "Questions about Ashok Reddy Kundurru"}
        className="group hover:border-accent/50 focus-visible:border-accent fixed right-4 bottom-6 z-[55] grid size-12 place-items-center rounded-full border border-white/10 bg-white/[0.06] shadow-lg shadow-black/40 backdrop-blur-xl transition duration-300 hover:scale-105 hover:shadow-[0_0_24px_rgba(200,255,62,0.2)] sm:right-6"
      >
        {open ? (
          <X className="text-fg/80 group-hover:text-accent size-[18px] transition" strokeWidth={1.75} />
        ) : (
          <MessageCircle className="text-fg/80 group-hover:text-accent size-[18px] transition" strokeWidth={1.75} />
        )}
      </button>
    </>
  );
}
