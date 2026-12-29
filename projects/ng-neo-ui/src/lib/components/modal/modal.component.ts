import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  afterRender,
  booleanAttribute,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../directives/neo-component.directive';
import { NeoButtonComponent } from '../button/neo-button.component';
import { NeoDividerComponent } from '../divider/divider.component';
import type { NeoPadding, NeoRadius } from '../neo.types';

// Must match the motion duration in styles/_motion.scss.
const MODAL_ANIMATION_MS = 300;

let openModalCount = 0;
let previousBodyOverflow = '';

function lockBodyScroll(): void {
  if (typeof document === 'undefined') {
    return;
  }

  if (openModalCount === 0) {
    previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }

  openModalCount += 1;
}

function unlockBodyScroll(): void {
  if (typeof document === 'undefined' || openModalCount === 0) {
    return;
  }

  openModalCount -= 1;

  if (openModalCount === 0) {
    document.body.style.overflow = previousBodyOverflow;
  }
}

@Component({
  selector: 'neo-modal',
  standalone: true,
  imports: [NeoComponentDirective, NeoButtonComponent, NeoDividerComponent],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NEO_COMPONENT, useValue: 'modal' }],
  host: {
    '[class.neo-modal-open]': 'visible()',
    '[class.neo-modal-closing]': 'closing()',
  },
})
export class NeoModalComponent {
  readonly header = input<string>('');
  readonly subheader = input<string>('');
  readonly open = input(false, { transform: booleanAttribute });
  readonly closeOnMask = input(true, { transform: booleanAttribute });
  readonly closeOnEscape = input(true, { transform: booleanAttribute });
  readonly padding = input<NeoPadding>('md');
  readonly radius = input<NeoRadius>('md');
  readonly openChange = output<boolean>();

  protected readonly visible = signal(false);
  protected readonly closing = signal(false);
  protected readonly hasHeaderSlot = signal(false);
  protected readonly hasFooterSlot = signal(false);
  protected readonly showHeaderDivider = computed(
    () => this.hasHeaderText() || this.hasHeaderSlot(),
  );
  protected readonly showFooterDivider = computed(() => this.hasFooterSlot());

  private readonly hasHeaderText = computed(
    () => this.header().trim() !== '' || this.subheader().trim() !== '',
  );

  private closeTimer: ReturnType<typeof setTimeout> | null = null;

  private readonly closeButton = viewChild('closeButton', {
    read: ElementRef<HTMLButtonElement>,
  });
  private readonly headerEl = viewChild<ElementRef<HTMLElement>>('modalHeader');
  private readonly footerEl = viewChild<ElementRef<HTMLElement>>('modalFooter');

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => this.cancelClose());

    effect(
      () => {
        if (this.open()) {
          this.cancelClose();
          this.closing.set(false);
          this.visible.set(true);

          // Wait for the open class so the dialog is visible before focus.
          setTimeout(() => {
            if (this.open()) {
              this.closeButton()?.nativeElement.focus();
            }
          });
        } else if (this.visible()) {
          this.closing.set(true);
          this.closeTimer = setTimeout(() => {
            this.closeTimer = null;
            this.closing.set(false);
            this.visible.set(false);
          }, MODAL_ANIMATION_MS);
        }
      },
      { allowSignalWrites: true },
    );

    // Show a divider only when the header or footer has content.
    const renderRef = afterRender(() => {
      this.hasHeaderSlot.set(
        this.headerEl()?.nativeElement.querySelector('[neoModalHeader]') !=
          null,
      );
      this.hasFooterSlot.set(
        this.footerEl()?.nativeElement.querySelector('[neoModalFooter]') !=
          null,
      );
    });
    destroyRef.onDestroy(() => renderRef.destroy());

    // Lock the page scroll while any modal is visible.
    effect((onCleanup) => {
      if (!this.visible()) {
        return;
      }

      lockBodyScroll();
      onCleanup(() => unlockBodyScroll());
    });
  }

  private cancelClose(): void {
    if (this.closeTimer !== null) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }

  protected close(): void {
    this.openChange.emit(false);
  }

  protected onMaskClick(): void {
    if (this.closeOnMask()) {
      this.close();
    }
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.open() && this.closeOnEscape()) {
      this.close();
    }
  }
}
