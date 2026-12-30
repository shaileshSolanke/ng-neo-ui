import { Component, TemplateRef, contentChild } from '@angular/core';

/**
 * Roll item for neo-search.
 * Put one ng-template inside. The component rolls through all items in a loop.
 */
@Component({
  selector: 'neo-search-placeholder-roll',
  standalone: true,
  template: '<ng-content></ng-content>',
  host: {
    class: 'neo-search-placeholder-roll',
    style: 'display: block;',
  },
})
export class NeoSearchPlaceholderRollComponent {
  /** Template with one roll item. */
  readonly template = contentChild(TemplateRef);
}
