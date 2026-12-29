import { Component } from '@angular/core';

/** Body wrapper for neo-card. Holds the projected card content. */
@Component({
  selector: 'neo-card-body',
  standalone: true,
  template: '<ng-content></ng-content>',
  host: {
    class: 'neo-card-body neo-font-normal',
  },
})
export class NeoCardBodyComponent {}
