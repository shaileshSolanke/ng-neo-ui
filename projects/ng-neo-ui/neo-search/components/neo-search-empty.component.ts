import { Component, TemplateRef, contentChild } from '@angular/core';

/**
 * Empty state for neo-search.
 * Put one ng-template inside. Shown when a valid search has no suggestions.
 */
@Component({
  selector: 'neo-search-empty',
  standalone: true,
  template: '<ng-content></ng-content>',
  host: {
    class: 'neo-search-empty',
  },
})
export class NeoSearchEmptyComponent {
  /** Template with the empty state content. */
  readonly template = contentChild(TemplateRef);
}
