import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  OnDestroy,
  afterNextRender,
  booleanAttribute,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  numberAttribute,
  signal,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import { NeoButtonComponent } from 'ng-neo-ui/neo-button';
import type {
  NeoRadius,
  NeoScrolltopBehavior,
  NeoScrolltopPosition,
  NeoScrolltopTarget,
  NeoSize,
  NeoSizeProvider,
} from 'ng-neo-ui/core';

// Must match the motion duration in styles/_motion.scss.
const SCROLLTOP_ANIMATION_MS = 300;

/**
 * Scrolltop button component. Shows a button after the page or parent scrolls
 * past a threshold and scrolls back to the top when clicked.
 */
@Component({
  selector: 'neo-scrolltop',
  standalone: true,
  imports: [NeoButtonComponent],
  templateUrl: './neo-scrolltop.component.html',
  styleUrl: './neo-scrolltop.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'scrolltop' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoScrolltopComponent),
    },
  ],
  host: {
    '[class.neo-scrolltop-show]': 'shown()',
    '[class.neo-scrolltop-closing]': 'closing()',
    '[attr.data-target]': 'target()',
    '[attr.data-behavior]': 'behavior()',
    '[attr.data-position]': 'position()',
    '[style.--neo-scrolltop-offset]': 'offset()',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoScrolltopComponent implements OnDestroy, NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** `window` scrolls the page. `parent` scrolls the nearest scrollable parent. */
  readonly target = input<NeoScrolltopTarget>('window');
  /** `smooth` animates the scroll. `auto` jumps to the top at once. */
  readonly behavior = input<NeoScrolltopBehavior>('smooth');
  /** Scroll point, from 0 to 1, where the button shows. */
  readonly threshold = input(0.5, { transform: numberAttribute });
  /** Name for screen readers. Also shows as text on the button when `text` is true. */
  readonly label = input('Back to top');
  /** Screen corner for the button. */
  readonly position = input<NeoScrolltopPosition>('bottom-right');
  /** Distance from the screen edge. Any CSS length. */
  readonly offset = input('var(--neo-spacing-6, 1.5em)');
  /** Button size. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the scrolltop, passed to its button. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
  /** Button radius. */
  readonly radius = input<NeoRadius>('md');
  /** Show the arrow icon. */
  readonly icon = input(true, { transform: booleanAttribute });
  /** Show the label text on the button. */
  readonly text = input(false, { transform: booleanAttribute });
  /** Hide the button some time after the last scroll. */
  readonly autoHide = input(false, { transform: booleanAttribute });
  /** Delay in milliseconds before the button hides again. */
  readonly hideAfter = input(3000, { transform: numberAttribute });

  /** True after the scroll point set by `threshold`. */
  protected readonly visible = signal(false);
  /** True while the button is on screen, including the exit animation. */
  protected readonly shown = signal(false);
  /** True while the exit animation runs. */
  protected readonly closing = signal(false);

  /** True after the auto hide timer hides the button until the next scroll. */
  private readonly autoHidden = signal(false);
  /** Visibility after the auto hide timer, which a new scroll clears. */
  protected readonly active = computed(
    () => this.visible() && !this.autoHidden(),
  );

  private readonly elementRef = inject(ElementRef<HTMLElement>);
  /** Element that the component listens to: the window or a scrollable parent. */
  private scrollTarget: Window | HTMLElement | null = null;
  /** Timer for the exit animation. */
  private closeTimer: ReturnType<typeof setTimeout> | null = null;
  /** Timer for the auto hide feature. */
  private autoHideTimer: ReturnType<typeof setTimeout> | null = null;
  /** True after the first render, when the scroll target can be bound. */
  private ready = false;

  /** Clears the auto hide state and updates visibility on each scroll. */
  private readonly onScroll = (): void => {
    this.autoHidden.set(false);
    this.updateVisibility();
  };

  constructor() {
    afterNextRender(() => {
      this.ready = true;
      this.bindScrollTarget();
    });

    effect(
      () => {
        this.target();
        if (this.ready) {
          this.bindScrollTarget();
        }
      },
      { allowSignalWrites: true },
    );

    effect(
      () => {
        this.threshold();
        this.autoHide();
        this.hideAfter();
        if (this.ready) {
          this.updateVisibility();
        }
      },
      { allowSignalWrites: true },
    );

    effect(
      () => {
        if (this.active()) {
          this.cancelClose();
          this.closing.set(false);
          this.shown.set(true);
        } else if (this.shown()) {
          this.shown.set(false);
          this.startClose();
        }
      },
      { allowSignalWrites: true },
    );

    inject(DestroyRef).onDestroy(() => {
      this.cancelClose();
      this.cancelAutoHide();
    });
  }

  /** Detaches the scroll listener on destroy. */
  ngOnDestroy(): void {
    this.unbindScrollTarget();
  }

  /** Scrolls the page or the scrollable parent back to the top. */
  protected scrollToTop(): void {
    if (typeof window === 'undefined') {
      return;
    }

    const behavior = this.behavior();

    if (this.target() === 'parent') {
      this.findScrollableParent()?.scrollTo({ top: 0, behavior });
      return;
    }

    window.scrollTo({ top: 0, behavior });
  }

  /** Starts the exit animation timer when the button hides. */
  private startClose(): void {
    this.closing.set(true);
    this.closeTimer = setTimeout(() => {
      this.closeTimer = null;
      this.closing.set(false);
    }, SCROLLTOP_ANIMATION_MS);
  }

  /** Stops the exit animation timer. */
  private cancelClose(): void {
    if (this.closeTimer !== null) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }

  /** Starts the timer that hides the button after `hideAfter` milliseconds. */
  private startAutoHide(): void {
    this.cancelAutoHide();
    this.autoHideTimer = setTimeout(
      () => {
        this.autoHideTimer = null;
        this.autoHidden.set(true);
      },
      Math.max(0, this.hideAfter()),
    );
  }

  /** Stops the auto hide timer. */
  private cancelAutoHide(): void {
    if (this.autoHideTimer !== null) {
      clearTimeout(this.autoHideTimer);
      this.autoHideTimer = null;
    }
  }

  /** Finds the scroll target and listens to its scroll events. */
  private bindScrollTarget(): void {
    this.unbindScrollTarget();

    if (typeof window === 'undefined') {
      return;
    }

    this.scrollTarget =
      this.target() === 'parent' ? this.findScrollableParent() : window;
    this.scrollTarget?.addEventListener('scroll', this.onScroll, {
      passive: true,
    });
    this.updateVisibility();
  }

  /** Removes the scroll listener and resets the visibility state. */
  private unbindScrollTarget(): void {
    this.scrollTarget?.removeEventListener('scroll', this.onScroll);
    this.scrollTarget = null;
    this.cancelAutoHide();
    this.autoHidden.set(false);
    this.visible.set(false);
  }

  /** Shows or hides the button from the current scroll position. */
  private updateVisibility(): void {
    const target = this.scrollTarget;

    if (!target) {
      this.visible.set(false);
      this.cancelAutoHide();
      return;
    }

    const isWindow = target === window;
    const scrollTop = isWindow
      ? window.scrollY
      : (target as HTMLElement).scrollTop;
    const maxScroll = isWindow
      ? document.documentElement.scrollHeight - window.innerHeight
      : (target as HTMLElement).scrollHeight -
        (target as HTMLElement).clientHeight;
    const threshold = Math.min(1, Math.max(0, this.threshold()));
    const shouldShow =
      maxScroll > 0 && scrollTop > 0 && scrollTop >= maxScroll * threshold;

    this.visible.set(shouldShow);

    if (shouldShow && this.autoHide()) {
      this.startAutoHide();
    } else {
      this.cancelAutoHide();
    }
  }

  /** Finds the nearest parent element that can scroll vertically. */
  private findScrollableParent(): HTMLElement | null {
    let element = this.elementRef.nativeElement.parentElement;

    while (element) {
      const overflowY = getComputedStyle(element).overflowY;
      if (
        overflowY === 'auto' ||
        overflowY === 'scroll' ||
        overflowY === 'overlay'
      ) {
        return element;
      }
      element = element.parentElement;
    }

    return null;
  }
}
