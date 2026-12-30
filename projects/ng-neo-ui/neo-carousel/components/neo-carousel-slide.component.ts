import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  ViewChild,
  computed,
  input,
  signal,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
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
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'carouselSlide' }],
  host: {
    style: 'display: none;',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoCarouselSlideComponent {
  /** Text used for the slide label in the accessibility tree. */
  readonly label = input<string>('');
  /** Font size of the slide. Defaults to the parent carousel size. */
  readonly size = input<NeoSize | null>(null);

  /** Size passed from the parent carousel. */
  readonly carouselSize = signal<NeoSize>('md');

  /** Slide size: own size if set, otherwise the parent carousel size. */
  protected readonly resolvedSize = computed(
    () => this.size() ?? this.carouselSize(),
  );

  /** Template with the projected slide content. */
  @ViewChild(TemplateRef, { static: true })
  readonly template!: TemplateRef<unknown>;
}
