import { Injectable, signal } from '@angular/core';

/** Tracks the window width so components can pick a responsive size. */
@Injectable({ providedIn: 'root' })
export class NeoViewportService {
  private readonly widthState = signal(readWidth());
  /** Current window width in pixels. Zero when there is no window. */
  readonly width = this.widthState.asReadonly();

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener(
        'resize',
        () => this.widthState.set(readWidth()),
        { passive: true },
      );
    }
  }
}

/** Window width in pixels. Zero when there is no window, such as on the server. */
function readWidth(): number {
  return typeof window === 'undefined' ? 0 : window.innerWidth;
}
