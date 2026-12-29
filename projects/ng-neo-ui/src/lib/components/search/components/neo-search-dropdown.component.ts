import { Component } from '@angular/core';

/**
 * Dropdown panel wrapper for neo-search.
 * Stays open while the state changes inside it, so the open animation plays once.
 */
@Component({
  selector: 'neo-search-dropdown',
  standalone: true,
  template: '<ng-content></ng-content>',
  host: {
    class: 'neo-search-dropdown',
  },
})
export class NeoSearchDropdownComponent {}
