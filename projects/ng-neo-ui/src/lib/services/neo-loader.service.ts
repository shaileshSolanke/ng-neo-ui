import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import {
  NavigationCancel,
  NavigationEnd,
  NavigationError,
  NavigationStart,
  Router,
  type Event as RouterEvent,
} from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export interface NeoLoaderOptions {
  /** Text shown under the loader image. */
  text?: string;
  /** Path or URL of the loader image. */
  img?: string;
  /** Auto-hide the loader after this many seconds. */
  seconds?: number;
}

interface NeoLoaderState {
  text: string;
  img: string;
}

@Injectable({ providedIn: 'root' })
export class NeoLoaderService {
  private readonly router = inject(Router, { optional: true });
  private readonly destroyRef = inject(DestroyRef);
  private readonly state = signal<NeoLoaderState | null>(null);
  private hideTimer: ReturnType<typeof setTimeout> | null = null;
  private routeMinTimer: ReturnType<typeof setTimeout> | null = null;
  private routeLoader: NeoLoaderOptions | null = null;
  private routeLoaderActive = false;
  private routePending = false;

  readonly visible = computed(() => this.state() !== null);
  readonly text = computed(() => this.state()?.text ?? '');
  readonly img = computed(() => this.state()?.img ?? '');

  constructor() {
    this.router?.events
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((event) => this.onNavigation(event));
  }

  /** Shows the global loader. Pass text, an image path, and optional seconds. */
  show(options: NeoLoaderOptions = {}): void {
    this.routeLoaderActive = false;
    this.routePending = false;
    this.open(options);
  }

  /** Hides the global loader. */
  hide(): void {
    this.clearTimers();
    this.routeLoaderActive = false;
    this.routePending = false;
    this.state.set(null);
  }

  /** Updates the loader text while the loader is visible. */
  updateText(text: string): void {
    const current = this.state();
    if (!current) {
      return;
    }
    this.state.set({ ...current, text });
  }

  /** Updates the loader image path while the loader is visible. */
  updateImg(img: string): void {
    const current = this.state();
    if (!current) {
      return;
    }
    this.state.set({ ...current, img });
  }

  /**
   * Shows the loader on route navigation start and hides it when navigation ends.
   * Pass `seconds` to keep the loader visible until navigation ends and at least
   * that many seconds have passed, whichever is later.
   */
  enableRouteLoader(options: NeoLoaderOptions = {}): void {
    this.routeLoader = options;
  }

  /** Stops showing the loader on route navigation. */
  disableRouteLoader(): void {
    this.routeLoader = null;
  }

  private open(options: NeoLoaderOptions): void {
    this.clearTimers();
    this.state.set({
      text: options.text ?? '',
      img: options.img ?? '',
    });
    if (options.seconds !== undefined && options.seconds > 0) {
      this.hideTimer = setTimeout(() => this.hide(), options.seconds * 1000);
    }
  }

  private clearTimers(): void {
    if (this.hideTimer !== null) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
    if (this.routeMinTimer !== null) {
      clearTimeout(this.routeMinTimer);
      this.routeMinTimer = null;
    }
  }

  private onNavigation(event: RouterEvent): void {
    if (!this.routeLoader) {
      return;
    }
    if (event instanceof NavigationStart) {
      this.routeLoaderActive = true;
      this.routePending = true;
      this.open({ text: this.routeLoader.text, img: this.routeLoader.img });
      const seconds = this.routeLoader.seconds;
      if (seconds !== undefined && seconds > 0) {
        this.routeMinTimer = setTimeout(() => {
          this.routeMinTimer = null;
          if (!this.routePending) {
            this.hide();
          }
        }, seconds * 1000);
      }
    } else if (
      event instanceof NavigationEnd ||
      event instanceof NavigationCancel ||
      event instanceof NavigationError
    ) {
      this.routePending = false;
      if (this.routeLoaderActive && this.routeMinTimer === null) {
        this.hide();
      }
    }
  }
}
