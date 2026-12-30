import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  ViewChild,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_RESPONSIVE_SIZE_DEFAULTS,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize } from 'ng-neo-ui/core';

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
  ],
  host: {
    style: 'display: none;',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoCarouselSlideComponent {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Text used for the slide label in the accessibility tree. */
  readonly label = input<string>('');
  /** Font size of the slide. Defaults to the parent carousel size. */
  readonly size = input<NeoSize | null>(null);

  /** Size passed from the parent carousel. */
  readonly carouselSize = signal<NeoSize>('md');

  /** Slide size: responsive size, own size, or the parent carousel size. */
  protected readonly resolvedSize = computed(() =>
    this.neoHost.resolveSize(this.size() ?? this.carouselSize()),
  );

  /** Template with the projected slide content. */
  @ViewChild(TemplateRef, { static: true })
  readonly template!: TemplateRef<unknown>;
}
