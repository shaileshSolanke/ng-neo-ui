import { Component } from '@angular/core';

/**
 * Placeholder wrapper for neo-search.
 * Rendered around the custom placeholder content while the placeholder shows.
 */
@Component({
  selector: 'neo-search-placeholder',
  standalone: true,
  template: '<ng-content></ng-content>',
  host: {
    class: 'neo-search-placeholder',
  },
})
export class NeoSearchPlaceholderComponent {}
