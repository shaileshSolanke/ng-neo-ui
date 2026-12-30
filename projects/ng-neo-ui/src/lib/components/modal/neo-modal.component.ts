import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  booleanAttribute,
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
import type {
  NeoContainerPadding,
  NeoFullRadius,
  NeoRadius,
  NeoSize,
} from '../neo.types';
import { NeoModalBodyComponent } from './components/neo-modal-body.component';
import { NeoModalFooterComponent } from './components/neo-modal-footer.component';
import { NeoModalHeaderComponent } from './components/neo-modal-header.component';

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
  imports: [
    NeoComponentDirective,
    NeoModalHeaderComponent,
    NeoModalBodyComponent,
    NeoModalFooterComponent,
  ],
  templateUrl: './neo-modal.component.html',
  styleUrl: './neo-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NEO_COMPONENT, useValue: 'modal' }],
  host: {
    class: 'neo-flex neo-align-center neo-justify-center',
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
  readonly padding = input<NeoContainerPadding>('md');
  readonly radius = input<NeoRadius>('md');
  /** Corner radius of the close button. */
  readonly closeButtonRadius = input<NeoFullRadius>('md');
  /** Font size of the modal and its parts. */
  readonly size = input<NeoSize>('md');
  readonly openChange = output<boolean>();

  protected readonly visible = signal(false);
  protected readonly closing = signal(false);

  private closeTimer: ReturnType<typeof setTimeout> | null = null;

  private readonly dialogEl = viewChild<ElementRef<HTMLElement>>('dialog');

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
              this.dialogEl()
                ?.nativeElement.querySelector<HTMLButtonElement>(
                  '.neo-modal-close',
                )
                ?.focus();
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
