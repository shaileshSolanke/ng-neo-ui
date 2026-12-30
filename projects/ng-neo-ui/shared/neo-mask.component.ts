import { ChangeDetectionStrategy, Component, output } from '@angular/core';

/**
 * Mask used behind overlays such as modal, search and loader.
 * It fills the overlay area, dims the page, and emits when clicked.
 */
@Component({
  selector: 'neo-mask',
  standalone: true,
  template: '',
  styleUrl: './neo-mask.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'aria-hidden': 'true',
    '(click)': 'maskClick.emit()',
  },
})
export class NeoMaskComponent {
  /** Fires when the user clicks the mask. */
  readonly maskClick = output<void>();
}
