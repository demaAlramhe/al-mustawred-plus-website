"use client";

import { useAccessibility } from "@/context/AccessibilityContext";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
} from "react";

function AccessibilityIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="4.5" r="2" fill="currentColor" stroke="none" />
      <path d="M12 7v4.5" />
      <path d="M7.5 10.5 12 12l4.5-1.5" />
      <path d="M9 16.5 7.5 21" />
      <path d="M15 16.5 16.5 21" />
      <circle cx="6" cy="18" r="2.25" />
      <circle cx="18" cy="18" r="2.25" />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden
    >
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

type ToggleKey =
  | "highContrast"
  | "lightContrast"
  | "stopMotion"
  | "highlightLinks"
  | "readableFont"
  | "textSpacing"
  | "largeCursor"
  | "hideImages"
  | "buttonFocus";

interface PanelActionProps {
  label: string;
  onClick: () => void;
  active?: boolean;
  pressed?: boolean;
  actionRef?: React.RefObject<HTMLButtonElement | null>;
}

function PanelAction({
  label,
  onClick,
  active,
  pressed,
  actionRef,
}: PanelActionProps) {
  return (
    <button
      ref={actionRef}
      type="button"
      onClick={onClick}
      aria-pressed={pressed}
      className={cn(
        "a11y-panel-btn group flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-start text-sm font-medium transition-all duration-200",
        "border-gold/20 bg-white/5 text-cream hover:border-gold/45 hover:bg-gold/10",
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        active &&
          "border-gold/60 bg-gold/15 text-white shadow-inner shadow-gold/10"
      )}
    >
      <span
        className={cn(
          "flex h-2 w-2 shrink-0 rounded-full border border-gold/50 transition-colors",
          active ? "bg-gold border-gold" : "bg-transparent group-hover:bg-gold/40"
        )}
        aria-hidden
      />
      <span>{label}</span>
    </button>
  );
}

export function AccessibilityWidget() {
  const { t, dir } = useLanguage();
  const a = t.accessibility;
  const {
    state,
    panelOpen,
    setPanelOpen,
    togglePanel,
    increaseText,
    decreaseText,
    toggle,
    reset,
    isActive,
  } = useAccessibility();

  const titleId = useId();
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstActionRef = useRef<HTMLButtonElement>(null);

  const closePanel = useCallback(() => setPanelOpen(false), [setPanelOpen]);

  useEffect(() => {
    if (!panelOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closePanel();
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => firstActionRef.current?.focus(), 50);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      window.clearTimeout(timer);
    };
  }, [panelOpen, closePanel]);

  const toggles: { key: ToggleKey; label: string }[] = [
    { key: "highContrast", label: a.highContrast },
    { key: "lightContrast", label: a.lightContrast },
    { key: "stopMotion", label: a.stopMotion },
    { key: "highlightLinks", label: a.highlightLinks },
    { key: "readableFont", label: a.readableFont },
    { key: "textSpacing", label: a.textSpacing },
    { key: "largeCursor", label: a.largeCursor },
    { key: "hideImages", label: a.hideImages },
    { key: "buttonFocus", label: a.buttonFocus },
  ];

  const textScaled = state.fontScale !== 0;

  return (
    <>
      {panelOpen && (
        <button
          type="button"
          className="fixed inset-0 z-[55] bg-dark/50 backdrop-blur-[2px] transition-opacity"
          aria-label={a.closeLabel}
          onClick={closePanel}
          tabIndex={-1}
        />
      )}

      <div
        id={panelId}
        ref={panelRef}
        role="dialog"
        aria-modal={panelOpen}
        aria-labelledby={titleId}
        aria-hidden={!panelOpen}
        dir={dir}
        className={cn(
          "fixed top-0 z-[60] flex h-full w-full max-w-[min(100vw,22rem)] flex-col border-gold/25 bg-dark shadow-2xl shadow-black/50 transition-transform duration-300 ease-out",
          "end-0 border-s",
          panelOpen
            ? "translate-x-0"
            : dir === "rtl"
              ? "-translate-x-full pointer-events-none"
              : "translate-x-full pointer-events-none"
        )}
      >
        <div className="relative flex shrink-0 items-center justify-between gap-3 border-b border-gold/20 bg-gradient-to-b from-gold/10 to-transparent px-5 py-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
              <AccessibilityIcon className="h-5 w-5" />
            </span>
            <h2 id={titleId} className="font-display text-lg font-semibold text-cream">
              {a.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={closePanel}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 text-cream/80 transition-colors hover:border-gold/50 hover:bg-gold/10 hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            aria-label={a.closeLabel}
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-2 overflow-y-auto p-4 pb-8 scrollbar-none">
          <PanelAction
            label={a.increaseText}
            onClick={increaseText}
            active={state.fontScale > 0}
            actionRef={firstActionRef}
          />
          <PanelAction
            label={a.decreaseText}
            onClick={decreaseText}
            active={state.fontScale < 0}
          />

          {toggles.map(({ key, label }) => (
            <PanelAction
              key={key}
              label={label}
              onClick={() => toggle(key)}
              active={isActive(key)}
              pressed={isActive(key)}
            />
          ))}

          <div className="mt-2 border-t border-gold/15 pt-4">
            <PanelAction
              label={a.reset}
              onClick={reset}
              active={textScaled || toggles.some(({ key }) => isActive(key))}
            />
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-dark to-transparent"
          aria-hidden
        />
      </div>

      <button
        ref={toggleRef}
        type="button"
        onClick={togglePanel}
        aria-expanded={panelOpen}
        aria-controls={panelId}
        aria-haspopup="dialog"
        aria-label={panelOpen ? a.closeLabel : a.openLabel}
        className={cn(
          "fixed bottom-5 end-4 z-50 flex h-14 w-14 items-center justify-center rounded-full sm:bottom-6 sm:end-6 sm:h-16 sm:w-16",
          "border-2 border-gold bg-dark text-gold shadow-xl shadow-black/40",
          "transition-all duration-300 hover:scale-105 hover:bg-dark-soft hover:shadow-2xl hover:shadow-gold/20",
          "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold",
          "a11y-float-btn",
          panelOpen && "ring-2 ring-gold/50 ring-offset-2 ring-offset-cream"
        )}
      >
        <AccessibilityIcon className="h-7 w-7 sm:h-8 sm:w-8" />
      </button>
    </>
  );
}
