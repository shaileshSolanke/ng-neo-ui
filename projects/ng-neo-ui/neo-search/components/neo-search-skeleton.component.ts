import { Component, TemplateRef, contentChild } from '@angular/core';

/**
 * Skeleton for neo-search.
 * Put one ng-template inside. Shown while loading and no suggestions exist.
 */
@Component({
  selector: 'neo-search-skeleton',
  standalone: true,
  template: '<ng-content></ng-content>',
  host: {
    class: 'neo-search-skeleton',
  },
})
export class NeoSearchSkeletonComponent {
  /** Template with the skeleton content. */
  readonly template = contentChild(TemplateRef);
}
