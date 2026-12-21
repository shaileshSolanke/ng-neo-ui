import { Injectable, signal } from '@angular/core';
import type { NeoTheme } from '../components/neo.types';

const STORAGE_KEY = 'neo-theme';

@Injectable({ providedIn: 'root' })
export class NeoThemeService {
  private readonly themeState = signal<NeoTheme>(this.initialTheme());
  readonly theme = this.themeState.asReadonly();

  constructor() {
    this.apply(this.themeState());
  }

  set(theme: NeoTheme): void {
    this.themeState.set(theme);
    this.apply(theme);
  }

  toggle(): void {
    this.set(this.themeState() === 'dark' ? 'light' : 'dark');
  }

  private initialTheme(): NeoTheme {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved === 'light' || saved === 'dark') {
      return saved;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  private apply(theme: NeoTheme): void {
    document.documentElement.setAttribute('data-neo-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }
}
