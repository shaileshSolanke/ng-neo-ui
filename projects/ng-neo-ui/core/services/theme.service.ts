import { Injectable, signal } from '@angular/core';
import type { NeoTheme } from '../neo.types';

/** Local storage key that keeps the selected theme. */
const STORAGE_KEY = 'neo-theme';

/**
 * Stores the light or dark theme of the page. Applies the theme on the root
 * element and remembers it in local storage.
 */
@Injectable({ providedIn: 'root' })
export class NeoThemeService {
  private readonly themeState = signal<NeoTheme>(this.initialTheme());
  /** Current theme as a read-only signal. */
  readonly theme = this.themeState.asReadonly();

  constructor() {
    this.apply(this.themeState());
  }

  /** Sets the theme and applies it to the page. */
  set(theme: NeoTheme): void {
    this.themeState.set(theme);
    this.apply(theme);
  }

  /** Switches between light and dark theme. */
  toggle(): void {
    this.set(this.themeState() === 'dark' ? 'light' : 'dark');
  }

  /** Reads the saved theme, or the system color scheme if none is saved. */
  private initialTheme(): NeoTheme {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === 'light' || saved === 'dark') {
      return saved;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  /** Writes the theme to the root element and local storage. */
  private apply(theme: NeoTheme): void {
    document.documentElement.setAttribute('data-neo-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }
}
