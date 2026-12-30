import { Component, TemplateRef, contentChild } from '@angular/core';

/**
 * Suggestion template for neo-search.
 * Put one ng-template inside. Context: `$implicit` (item), `index`.
 */
@Component({
  selector: 'neo-search-suggestion',
  standalone: true,
  template: '<ng-content></ng-content>',
  host: {
    class: 'neo-search-suggestions',
  },
})
export class NeoSearchSuggestionComponent {
  readonly template = contentChild(TemplateRef);
}
