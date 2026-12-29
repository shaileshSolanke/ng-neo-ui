import { Component } from '@angular/core';

/** Footer wrapper for neo-card. Holds the projected footer actions. */
@Component({
  selector: 'neo-card-footer',
  standalone: true,
  templateUrl: './neo-card-footer.component.html',
  styleUrl: './neo-card-footer.component.scss',
  host: {
    class: 'neo-card-footer',
  },
})
export class NeoCardFooterComponent {}
