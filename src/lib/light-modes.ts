import {
  type ResolvedTheme,
  storeThemeChoice,
  syncThemeColor,
  THEME_ATTRIBUTE,
  THEME_CHOICE_ATTRIBUTE,
} from './theme';

export const LIGHT_MODE_EVENT = 'portfolio:light-mode';
export const LIGHT_MODE_KEY = 'portfolio:light-mode';
export const LIGHT_MODES = ['night', 'dawn', 'day', 'dusk'] as const;
export type LightMode = (typeof LIGHT_MODES)[number];

export function isLightMode(value: unknown): value is LightMode {
  return LIGHT_MODES.some((mode) => mode === value);
}

export function lightModeTheme(mode: LightMode): ResolvedTheme {
  return mode === 'night' || mode === 'dusk' ? 'dark' : 'light';
}

export function nextLightMode(mode: LightMode, offset = 1): LightMode {
  return LIGHT_MODES[(LIGHT_MODES.indexOf(mode) + offset + 4) % 4];
}

export function readLightMode(): LightMode | null {
  try {
    const value = window.sessionStorage.getItem(LIGHT_MODE_KEY);
    return isLightMode(value) ? value : null;
  } catch {
    return null;
  }
}

export function clearLightMode(): void {
  document.documentElement.removeAttribute('data-light-mode');
  try {
    window.sessionStorage.removeItem(LIGHT_MODE_KEY);
  } catch {
    // The site remains usable without browser storage.
  }
}

export function applyLightMode(mode: LightMode): void {
  const root = document.documentElement;
  const choice = lightModeTheme(mode);
  root.setAttribute('data-light-mode', mode);
  root.setAttribute(THEME_ATTRIBUTE, choice);
  root.setAttribute(THEME_CHOICE_ATTRIBUTE, choice);
  storeThemeChoice(choice);
  try {
    window.sessionStorage.setItem(LIGHT_MODE_KEY, mode);
  } catch {
    // Only session persistence is unavailable.
  }
  syncThemeColor(document);
  window.dispatchEvent(new CustomEvent(LIGHT_MODE_EVENT, { detail: mode }));
}

export function cordPull(distance: number): number {
  return Math.min(
    132,
    distance <= 90 ? Math.max(0, distance) : 90 + (distance - 90) * 0.45,
  );
}

export function releaseSwitch(distance: number): boolean {
  return distance < 6 || distance >= 64;
}
