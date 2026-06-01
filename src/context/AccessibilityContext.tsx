"use client";

import {
  applyA11yState,
  clampFontScale,
  DEFAULT_A11Y_STATE,
  loadA11yState,
  saveA11yState,
  type A11yState,
} from "@/lib/accessibility";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

type ToggleKey = keyof Omit<A11yState, "fontScale">;

interface AccessibilityContextValue {
  state: A11yState;
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  togglePanel: () => void;
  increaseText: () => void;
  decreaseText: () => void;
  toggle: (key: ToggleKey) => void;
  reset: () => void;
  isActive: (key: ToggleKey) => boolean;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(
  null
);

export function AccessibilityProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, setState] = useState<A11yState>(DEFAULT_A11Y_STATE);
  const [panelOpen, setPanelOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadA11yState();
    setState(loaded);
    applyA11yState(loaded);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    applyA11yState(state);
    saveA11yState(state);
  }, [state, hydrated]);

  const update = useCallback((patch: Partial<A11yState>) => {
    setState((prev) => {
      const next = { ...prev, ...patch };
      if (patch.highContrast) next.lightContrast = false;
      if (patch.lightContrast) next.highContrast = false;
      return next;
    });
  }, []);

  const increaseText = useCallback(() => {
    setState((prev) => ({
      ...prev,
      fontScale: clampFontScale(prev.fontScale + 1),
    }));
  }, []);

  const decreaseText = useCallback(() => {
    setState((prev) => ({
      ...prev,
      fontScale: clampFontScale(prev.fontScale - 1),
    }));
  }, []);

  const toggle = useCallback((key: ToggleKey) => {
    setState((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (key === "highContrast" && next.highContrast) next.lightContrast = false;
      if (key === "lightContrast" && next.lightContrast) next.highContrast = false;
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setState(DEFAULT_A11Y_STATE);
  }, []);

  const value = useMemo(
    () => ({
      state,
      panelOpen,
      setPanelOpen,
      togglePanel: () => setPanelOpen((o) => !o),
      increaseText,
      decreaseText,
      toggle,
      reset,
      isActive: (key: ToggleKey) => state[key],
    }),
    [state, panelOpen, increaseText, decreaseText, toggle, reset]
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility(): AccessibilityContextValue {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error("useAccessibility must be used within AccessibilityProvider");
  }
  return ctx;
}
