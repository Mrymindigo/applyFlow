"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { IoClose } from "react-icons/io5";
import { useI18n } from "@/context/LocaleContext";

interface ModalProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
  /** Sticky bar at the bottom of the modal, for the main actions. */
  footer?: ReactNode;
}

/**
 * Generic modal shell. On phones it is a bottom sheet that slides up from the screen edge;
 * from the `sm` breakpoint up it is a centred dialog. It knows nothing about applications.
 * Handles: backdrop click, Escape, focus on open and focus restored on close.
 */
export default function Modal({ title, onClose, footer, children }: ModalProps) {
  const { dict } = useI18n();
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  // Move focus into the dialog, and give it back to whatever opened it.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    return () => opener?.focus?.();
  }, []);

  return (
    <div
      className="animate-backdrop fixed inset-0 z-50 flex items-end justify-center bg-primary/40 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="animate-sheet flex max-h-[90dvh] w-full max-w-md flex-col rounded-t-3xl bg-background shadow-card outline-none sm:rounded-3xl"
      >
        {/* Grab handle: only a visual hint that this is a sheet (phones) */}
        <div className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-primary/10 sm:hidden" aria-hidden="true" />

        <div className="flex shrink-0 items-center justify-between px-6 pb-2 pt-4">
          <h3 id={titleId} className="text-lg font-bold text-text-primary">{title}</h3>
          <button
            onClick={onClose}
            aria-label={dict.common.close}
            className="rounded-full p-1 text-text-secondary hover:bg-primary/5"
          >
            <IoClose size={22} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-2 scrollbar-none">
          {children}
        </div>

        {footer && (
          <div className="shrink-0 border-t border-primary/5 px-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
            {footer}
          </div>
        )}
        {!footer && <div className="h-4 shrink-0" aria-hidden="true" />}
      </div>
    </div>
  );
}