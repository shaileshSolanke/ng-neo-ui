import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  forwardRef,
  inject,
  input,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type {
  NeoFullRadius,
  NeoSize,
  NeoSizeProvider,
  NeoButtonVariant,
} from 'ng-neo-ui/core';

/** Button component. Use it on a native button element with the `neoButton` attribute. */
@Component({
  selector: 'button[neoButton]',
  standalone: true,
  templateUrl: './neo-button.component.html',
  styleUrl: './neo-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'button' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoButtonComponent),
    },
  ],
  host: {
    class:
      'neo-inline-flex neo-align-center neo-justify-center neo-gap-2',
    '[class.neo-button-loading]': 'loading()',
    '[class.neo-button-icon]': 'icon()',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'resolvedSize()',
    '[attr.data-radius]': 'radius()',
    '[attr.type]': 'type()',
    '[attr.disabled]': 'isDisabled() ? "" : null',
    '[attr.aria-busy]': 'loading() ? "true" : null',
  },
})
export class NeoButtonComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Visual style of the button. Default is `outlined`. */
  readonly variant = input<NeoButtonVariant>('outlined');
  /** Font size and padding of the button. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the button, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
  /** Corner radius of the button. `full` makes it pill shaped. */
  readonly radius = input<NeoFullRadius>('md');
  /** Native type of the button element. */
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  /** Text shown on the button. */
  readonly label = input<string>('');
  /** Text shown while the button is loading. Falls back to `label` when empty. */
  readonly loadingLabel = input<string>('');
  /** When true, the button cannot be clicked. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** When true, shows the loading state and blocks clicks. */
  readonly loading = input(false, { transform: booleanAttribute });
  /** When true, the button content is treated as an icon and scales with the size. */
  readonly icon = input(false, { transform: booleanAttribute });

  /** True when the button is disabled or loading. */
  protected readonly isDisabled = computed(
    () => this.disabled() || this.loading(),
  );

  /** Text to show: the loading label while loading, otherwise the label. */
  protected readonly displayLabel = computed(() =>
    this.loading() && this.loadingLabel() ? this.loadingLabel() : this.label(),
  );
}
