import { describe, expect, it } from 'vitest';
import {
  cordPull,
  isLightMode,
  lightModeTheme,
  nextLightMode,
  releaseSwitch,
} from '../light-modes';

describe('pull cord appearance', () => {
  it('cycles through every palette with wraparound', () => {
    expect(nextLightMode('night')).toBe('dawn');
    expect(nextLightMode('dawn')).toBe('day');
    expect(nextLightMode('day')).toBe('dusk');
    expect(nextLightMode('dusk')).toBe('night');
    expect(nextLightMode('night', -1)).toBe('dusk');
  });
  it('keeps colours compatible with the existing theme system', () => {
    expect(lightModeTheme('night')).toBe('dark');
    expect(lightModeTheme('dusk')).toBe('dark');
    expect(lightModeTheme('dawn')).toBe('light');
    expect(lightModeTheme('day')).toBe('light');
    expect(isLightMode('system')).toBe(false);
    expect(isLightMode(null)).toBe(false);
  });
  it('supports taps, threshold pulls and a bounded stretch', () => {
    expect(releaseSwitch(0)).toBe(true);
    expect(releaseSwitch(30)).toBe(false);
    expect(releaseSwitch(63)).toBe(false);
    expect(releaseSwitch(64)).toBe(true);
    expect(cordPull(90)).toBe(90);
    expect(cordPull(100)).toBe(94.5);
    expect(cordPull(1000)).toBe(132);
  });
});
