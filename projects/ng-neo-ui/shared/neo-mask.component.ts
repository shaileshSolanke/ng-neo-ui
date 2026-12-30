import { ChangeDetectionStrategy, Component, output } from '@angular/core';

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
