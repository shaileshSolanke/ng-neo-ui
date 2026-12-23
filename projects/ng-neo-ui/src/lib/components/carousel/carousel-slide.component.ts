import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  ViewChild,
  input,
} from '@angular/core';

@Component({
  selector: 'neo-carousel-slide',
  standalone: true,
  template: '<ng-template><ng-content /></ng-template>',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    style: 'display: none;',
  },
})
export class NeoCarouselSlideComponent {
  /** Text used for the slide label in the accessibility tree. */
  readonly label = input<string>('');

  @ViewChild(TemplateRef, { static: true })
  readonly template!: TemplateRef<unknown>;
}
