import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterRender,
  booleanAttribute,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../directives/neo-component.directive';
import type { NeoPadding, NeoRadius } from '../neo.types';
import { NeoDividerComponent } from '../divider/divider.component';

@Component({
  selector: 'neo-card',
  standalone: true,
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'card' }],
  host: {
    '[class.neo-card-clickable]': 'clickable()',
    '[class.neo-clickable]': 'clickable()',
    '[attr.data-padding]': 'padding()',
    '[attr.data-radius]': 'radius()',
    '[attr.tabindex]': 'clickable() && !disabled() ? 0 : null',
    '[attr.role]': 'clickable() ? "button" : null',
    '[attr.aria-disabled]': 'disabled() ? "true" : null',
    '(keydown)': 'onKeydown($event)',
  },
  imports: [NeoDividerComponent],
})
export class NeoCardComponent {
  readonly header = input<string>('');
  readonly subheader = input<string>('');
  readonly clickable = input(false, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly padding = input<NeoPadding>('md');
  readonly radius = input<NeoRadius>('md');

  protected readonly hasHeaderSlot = signal(false);
  protected readonly hasFooterSlot = signal(false);
  protected readonly showHeaderDivider = computed(
    () => this.hasHeaderText() || this.hasHeaderSlot(),
  );
  protected readonly showFooterDivider = computed(() => this.hasFooterSlot());

  private readonly hasHeaderText = computed(
    () => this.header().trim() !== '' || this.subheader().trim() !== '',
  );
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly headerEl = viewChild<ElementRef<HTMLElement>>('cardHeader');
  private readonly footerEl = viewChild<ElementRef<HTMLElement>>('cardFooter');

  constructor() {
    const destroyRef = inject(DestroyRef);
    const renderRef = afterRender(() => {
      this.hasHeaderSlot.set(
        this.headerEl()?.nativeElement.querySelector('[neoCardHeader]') != null,
      );
      this.hasFooterSlot.set(
        this.footerEl()?.nativeElement.querySelector('[neoCardFooter]') != null,
      );
    });
    destroyRef.onDestroy(() => renderRef.destroy());
    // Use capture so a disabled card blocks the click before (click) bindings run.
    this.elementRef.nativeElement.addEventListener(
      'click',
      (event: MouseEvent) => {
        if (!this.disabled()) {
          return;
        }

        event.preventDefault();
        event.stopImmediatePropagation();
      },
      true,
    );
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (!this.clickable() || this.disabled()) {
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.elementRef.nativeElement.click();
    }
  }
}
