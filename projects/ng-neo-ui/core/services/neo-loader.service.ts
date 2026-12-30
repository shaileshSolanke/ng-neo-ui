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

/** Options for the global loader. */
export interface NeoLoaderOptions {
  /** Text shown under the loader image. */
  text?: string;
  /** Path or URL of the loader image. */
  img?: string;
  /** Auto-hide the loader after this many seconds. */
  seconds?: number;
}

/** What the loader shows at one time. */
interface NeoLoaderState {
  text: string;
  img: string;
}

/**
 * Controls the global neo-loader. It shows and hides the loader from code,
 * and can also show it during router navigation.
 */
@Injectable({ providedIn: 'root' })
export class NeoLoaderService {
  private readonly router = inject(Router, { optional: true });
  private readonly destroyRef = inject(DestroyRef);
  private readonly state = signal<NeoLoaderState | null>(null);
  /** Timer that hides the loader after `seconds`. */
  private hideTimer: ReturnType<typeof setTimeout> | null = null;
  /** Timer that keeps the route loader visible for the minimum time. */
  private routeMinTimer: ReturnType<typeof setTimeout> | null = null;
  private routeLoader: NeoLoaderOptions | null = null;
  /** True while a route navigation is in progress. */
  private routeLoaderActive = false;
  /** True while the route navigation has not ended yet. */
  private routePending = false;

  /** True when the loader is visible. */
  readonly visible = computed(() => this.state() !== null);
  /** Text that the loader shows. */
  readonly text = computed(() => this.state()?.text ?? '');
  /** Image path that the loader shows. */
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

  /** Sets the loader state and starts the auto-hide timer when needed. */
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

  /** Clears the hide timer and the route minimum timer. */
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

  /** Shows and hides the loader on router navigation events. */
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
