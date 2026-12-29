import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  contentChildren,
  inject,
  input,
  model,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../directives/neo-component.directive';
import { NeoButtonComponent } from '../button/neo-button.component';
import { NeoCardComponent } from '../card/neo-card.component';
import { NeoTabComponent } from './tab.component';

let tabsGroupCount = 0;

@Component({
  selector: 'neo-tabs',
  standalone: true,
  imports: [NgTemplateOutlet, NeoButtonComponent, NeoCardComponent],
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  host: {
    '[class.neo-tabs-vertical]': "orientation() === 'vertical'",
  },
  providers: [{ provide: NEO_COMPONENT, useValue: 'tabs' }],
})
export class NeoTabsComponent {
  /** Index of the active tab. Bind with `[(active)]` to update it. */
  readonly active = model(0);
  /** Direction of the tab list. `vertical` puts the tabs beside the panel. */
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');

  protected readonly tabs = contentChildren(NeoTabComponent);

  readonly activeIndex = computed(() => {
    const count = this.tabs().length;
    if (count === 0) {
      return -1;
    }

    return Math.min(Math.max(this.active(), 0), count - 1);
  });

  private readonly groupId = `neo-tabs-${++tabsGroupCount}`;
  private readonly host = inject(ElementRef<HTMLElement>);

  protected readonly tabIds = computed(() =>
    this.tabs().map((_, index) => ({
      tab: `${this.groupId}-tab-${index}`,
      panel: `${this.groupId}-panel-${index}`,
    })),
  );

  protected select(index: number): void {
    const tab = this.tabs()[index];
    if (!tab || tab.disabled()) {
      return;
    }

    this.active.set(index);
  }

  protected onTabKeydown(event: KeyboardEvent, index: number): void {
    let next: number | null = null;

    const vertical = this.orientation() === 'vertical';
    if (event.key === (vertical ? 'ArrowDown' : 'ArrowRight')) {
      next = this.findEnabled(index + 1, 1);
    } else if (event.key === (vertical ? 'ArrowUp' : 'ArrowLeft')) {
      next = this.findEnabled(index - 1, -1);
    } else if (event.key === 'Home') {
      next = this.findEnabled(0, 1);
    } else if (event.key === 'End') {
      next = this.findEnabled(this.tabs().length - 1, -1);
    }

    if (next === null) {
      return;
    }

    event.preventDefault();
    this.select(next);
    (this.host.nativeElement as HTMLElement)
      .querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [next]?.focus();
  }

  private findEnabled(start: number, step: 1 | -1): number | null {
    const tabs = this.tabs();
    const count = tabs.length;
    if (count === 0) {
      return null;
    }

    let index = start;
    for (let moved = 0; moved < count; moved += 1) {
      index = ((index % count) + count) % count;
      if (!tabs[index].disabled()) {
        return index;
      }
      index += step;
    }

    return null;
  }
}
