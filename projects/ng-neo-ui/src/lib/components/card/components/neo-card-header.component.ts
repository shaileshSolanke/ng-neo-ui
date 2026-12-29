import { Component, input } from '@angular/core';

/** Header wrapper for neo-card. Shows the title, subheader and projected content. */
@Component({
  selector: 'neo-card-header',
  standalone: true,
  templateUrl: './neo-card-header.component.html',
  styleUrl: './neo-card-header.component.scss',
  host: {
    class: 'neo-card-header',
  },
})
export class NeoCardHeaderComponent {
  readonly header = input<string>('');
  readonly subheader = input<string>('');
}
