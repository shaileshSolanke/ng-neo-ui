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

  /** Size passed from the parent carousel. `null` when there is no parent. */
  readonly carouselSize = signal<NeoSize | null>(null);

  /** Slide size: own responsive options, parent carousel size, then own size. */
  readonly resolvedSize = computed(() =>
    this.neoHost.resolveSize(this.size() ?? 'md', this.carouselSize()),
  );

  /** Template with the projected slide content. */
  @ViewChild(TemplateRef, { static: true })
  readonly template!: TemplateRef<unknown>;
}
