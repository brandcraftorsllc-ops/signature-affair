"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

const FOCUSABLE = 'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen overlay used by the lightbox and the info dialogs. Closes on Escape or backdrop click,
 * keeps keyboard focus inside while open, and returns focus to the opener on close.
 */
export function Overlay({
  label,
  onClose,
  onKeyDown,
  className,
  children,
}: {
  label: string;
  onClose: () => void;
  onKeyDown?: (e: KeyboardEvent) => void;
  className: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const keyRef = useRef(onKeyDown);
  keyRef.current = onKeyDown;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const first = ref.current?.querySelector<HTMLElement>(FOCUSABLE);
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key === "Tab" && ref.current) {
        const items = [...ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
        if (!items.length) return;
        const [a, z] = [items[0], items[items.length - 1]];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        } else if (!ref.current.contains(document.activeElement)) {
          e.preventDefault();
          a.focus();
        }
        return;
      }
      keyRef.current?.(e);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className={className}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {children}
    </div>
  );
}

export function InfoDialog({ title, body, onClose }: { title: string; body: string; onClose: () => void }) {
  return (
    <Overlay
      label={title}
      onClose={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-signature/90 p-4 backdrop-blur-md"
    >
      <div className="glass-dark w-full max-w-md rounded-[28px] p-8">
        <div className="flex items-start justify-between gap-6">
          <h3 className="font-display text-[1.5rem] text-ivory">{title}</h3>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-copper/30 text-ivory/70"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-5 text-[14.5px] leading-relaxed text-ivory/70">{body}</p>
      </div>
    </Overlay>
  );
}
