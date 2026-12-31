import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  ViewChild,
  computed,
  forwardRef,
  inject,
  input,
  signal,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NEO_RESPONSIVE_SIZE_DEFAULTS,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';

/**
 * One slide of neo-carousel. The projected content stays in a template that
 * the carousel renders inside a card.
 */
@Component({
  selector: 'neo-carousel-slide',
  standalone: true,
  template: '<ng-template><ng-content /></ng-template>',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'carouselSlide' },
    // The slide takes the size from its parent carousel. No default responsive size.
    { provide: NEO_RESPONSIVE_SIZE_DEFAULTS, useValue: null },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoCarouselSlideComponent),
    },
  ],
  host: {
    style: 'display: none;',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoCarouselSlideComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Text used for the slide label in the accessibility tree. */
  readonly label = input<string>('');
  /** Font size of the slide. Defaults to the parent carousel size. */
  readonly size = input<NeoSize | null>(null);

  /** Size passed from the parent carousel. */
  readonly carouselSize = signal<NeoSize>('md');

  /** Slide size: own responsive options, own size, or the parent carousel size. */
  readonly resolvedSize = computed(() =>
    this.neoHost.resolveOwnSize(this.size() ?? this.carouselSize()),
  );

  /** Template with the projected slide content. */
  @ViewChild(TemplateRef, { static: true })
  readonly template!: TemplateRef<unknown>;
}
