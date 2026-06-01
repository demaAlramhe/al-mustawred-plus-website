export const A11Y_STORAGE_KEY = "almustawred-a11y";

export interface A11yState {
  fontScale: number;
  highContrast: boolean;
  lightContrast: boolean;
  stopMotion: boolean;
  highlightLinks: boolean;
  readableFont: boolean;
  textSpacing: boolean;
  largeCursor: boolean;
  hideImages: boolean;
  buttonFocus: boolean;
}

export const DEFAULT_A11Y_STATE: A11yState = {
  fontScale: 0,
  highContrast: false,
  lightContrast: false,
  stopMotion: false,
  highlightLinks: false,
  readableFont: false,
  textSpacing: false,
  largeCursor: false,
  hideImages: false,
  buttonFocus: false,
};

export const FONT_SCALE_MIN = -3;
export const FONT_SCALE_MAX = 4;
export const FONT_SCALE_STEP = 0.125;

export function getFontScaleMultiplier(scale: number): number {
  return 1 + scale * FONT_SCALE_STEP;
}

export function applyA11yState(state: A11yState): void {
  const root = document.documentElement;

  root.style.setProperty(
    "--a11y-font-scale",
    String(getFontScaleMultiplier(state.fontScale))
  );

  const classes: Record<keyof Omit<A11yState, "fontScale">, string> = {
    highContrast: "a11y-high-contrast",
    lightContrast: "a11y-light-contrast",
    stopMotion: "a11y-stop-motion",
    highlightLinks: "a11y-highlight-links",
    readableFont: "a11y-readable-font",
    textSpacing: "a11y-text-spacing",
    largeCursor: "a11y-large-cursor",
    hideImages: "a11y-hide-images",
    buttonFocus: "a11y-button-focus",
  };

  Object.entries(classes).forEach(([key, className]) => {
    const enabled = state[key as keyof typeof classes];
    root.classList.toggle(className, enabled);
  });
}

export function loadA11yState(): A11yState {
  if (typeof window === "undefined") return DEFAULT_A11Y_STATE;
  try {
    const raw = localStorage.getItem(A11Y_STORAGE_KEY);
    if (!raw) return DEFAULT_A11Y_STATE;
    const parsed = JSON.parse(raw) as Partial<A11yState>;
    return {
      ...DEFAULT_A11Y_STATE,
      ...parsed,
      fontScale: clampFontScale(parsed.fontScale ?? 0),
    };
  } catch {
    return DEFAULT_A11Y_STATE;
  }
}

export function saveA11yState(state: A11yState): void {
  localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(state));
}

export function clampFontScale(scale: number): number {
  return Math.min(FONT_SCALE_MAX, Math.max(FONT_SCALE_MIN, Math.round(scale)));
}
