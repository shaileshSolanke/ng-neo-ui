import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  booleanAttribute,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type {
  NeoContainerPadding,
  NeoFullRadius,
  NeoModalPosition,
  NeoRadius,
  NeoSize,
  NeoSizeProvider,
} from 'ng-neo-ui/core';
import { NeoMaskComponent } from 'ng-neo-ui/shared';
import { NeoModalBodyComponent } from './components/neo-modal-body.component';
import { NeoModalFooterComponent } from './components/neo-modal-footer.component';
import { NeoModalHeaderComponent } from './components/neo-modal-header.component';

// Must match the motion duration in styles/_motion.scss.
const MODAL_ANIMATION_MS = 300;

/**
 * Modal dialog component. Shows a dialog above a mask when `open` is true,
 * with header, body and footer parts.
 */
@Component({
  selector: 'neo-modal',
  standalone: true,
  imports: [
    NeoComponentDirective,
    NeoMaskComponent,
    NeoModalHeaderComponent,
    NeoModalBodyComponent,
    NeoModalFooterComponent,
  ],
  templateUrl: './neo-modal.component.html',
  styleUrl: './neo-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'modal' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoModalComponent),
    },
  ],
  host: {
    class: 'neo-component neo-flex neo-align-center neo-justify-center',
    '[class.neo-modal-open]': 'visible()',
    '[class.neo-modal-closing]': 'closing()',
    '[attr.data-position]': 'position()',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoModalComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Title text shown in the header. */
  readonly header = input<string>('');
  /** Smaller muted text shown under the title. */
  readonly subheader = input<string>('');
  /** When true, the dialog opens. Bind with `[(open)]` to update it. */
  readonly open = input(false, { transform: booleanAttribute });
  /** When true, a click on the mask closes the modal. */
  readonly closeOnMask = input(true, { transform: booleanAttribute });
  /** When true, the Escape key closes the modal. */
  readonly closeOnEscape = input(true, { transform: booleanAttribute });
  /** Where the dialog sits on the screen: centered, on a side, or full screen. */
  readonly position = input<NeoModalPosition>('center');
  /** Inner padding of the dialog. */
  readonly padding = input<NeoContainerPadding>('md');
  /** Corner radius of the dialog. */
  readonly radius = input<NeoRadius>('md');
  /** Corner radius of the close button. */
  readonly closeButtonRadius = input<NeoFullRadius>('md');
  /** Font size of the modal and its parts. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the modal, passed to the dialog and its parts. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
  /** Emits the new open state when the modal asks to close. */
  readonly openChange = output<boolean>();

  /** True while the dialog is in the DOM, including the close animation. */
  protected readonly visible = signal(false);
  /** True while the close animation runs. */
  protected readonly closing = signal(false);

  /** Timer that removes the dialog after the close animation. */
  private closeTimer: ReturnType<typeof setTimeout> | null = null;

  private readonly dialogEl = viewChild<ElementRef<HTMLElement>>('dialog');

  constructor() {
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => this.cancelClose());

    // Show, focus and hide the dialog when `open` changes.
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
  }

  /** Stops the close timer if the close animation is running. */
  private cancelClose(): void {
    if (this.closeTimer !== null) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }

  /** Asks the parent to close the modal. */
  protected close(): void {
    this.openChange.emit(false);
  }

  /** Closes the modal on a mask click when `closeOnMask` is true. */
  protected onMaskClick(): void {
    if (this.closeOnMask()) {
      this.close();
    }
  }

  /** Closes the modal on the Escape key when `closeOnEscape` is true. */
  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.open() && this.closeOnEscape()) {
      this.close();
    }
  }
}
