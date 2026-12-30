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
} from '../../../directives/neo-component.directive';
import type { NeoSize } from '../../neo.types';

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

  protected readonly resolvedSize = computed(
    () => this.size() ?? this.carouselSize(),
  );

  @ViewChild(TemplateRef, { static: true })
  readonly template!: TemplateRef<unknown>;
}
