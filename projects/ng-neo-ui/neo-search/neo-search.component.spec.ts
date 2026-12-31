import { Component } from '@angular/core';
import { TestBed, fakeAsync, tick, discardPeriodicTasks } from '@angular/core/testing';
import { NeoSearchComponent } from './neo-search.component';
import { NeoSearchEmptyComponent } from './components/neo-search-empty.component';
import { NeoSearchPlaceholderRollComponent } from './components/neo-search-placeholder-roll.component';
import { NeoSearchSkeletonComponent } from './components/neo-search-skeleton.component';
import { NeoSearchSuggestionComponent } from './components/neo-search-suggestion.component';

@Component({
  standalone: true,
  imports: [NeoSearchComponent],
  template: `
    <neo-search
      [radius]="radius"
      [disabled]="disabled"
      [searchLabel]="searchLabel"
    />
  `,
})
class SearchHostComponent {
  radius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full' = 'full';
  disabled = false;
  searchLabel = 'Gotta search';
}

@Component({
  standalone: true,
  imports: [NeoSearchComponent, NeoSearchPlaceholderRollComponent],
  template: `
    <neo-search searchLabel="Gotta search">
      @for (item of items; track $index) {
        <neo-search-placeholder-roll>
          <ng-template>
            <em>{{ $index }}-{{ item }}</em>
          </ng-template>
        </neo-search-placeholder-roll>
      }
    </neo-search>
  `,
})
class SearchTemplateHostComponent {
  items: readonly string[] = ['Hoopa'];
}

@Component({
  standalone: true,
  imports: [
    NeoSearchComponent,
    NeoSearchEmptyComponent,
    NeoSearchSkeletonComponent,
    NeoSearchSuggestionComponent,
  ],
  template: `
    <neo-search
      [suggestions]="suggestions"
      [loading]="loading"
      (searchChange)="emitted.push($event)"
      (suggestionSelect)="selected.push($event)"
    >
      <neo-search-suggestion>
        <ng-template let-item let-i="index">
          <em>{{ i }}:{{ item }}</em>
        </ng-template>
      </neo-search-suggestion>
      <neo-search-empty>
        <ng-template>
          <em>No results</em>
        </ng-template>
      </neo-search-empty>
      <neo-search-skeleton>
        <ng-template>
          <em>Loading</em>
        </ng-template>
      </neo-search-skeleton>
    </neo-search>
  `,
})
class SearchEventsHostComponent {
  emitted: string[] = [];
  selected: unknown[] = [];
  suggestions: readonly unknown[] = [];
  loading = false;
}

describe('NeoSearchComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SearchHostComponent],
    }).compileComponents();
  });

  function getInput(
    fixture: ReturnType<typeof TestBed.createComponent<SearchHostComponent>>,
  ) {
    return fixture.nativeElement.querySelector('input') as HTMLInputElement;
  }

  it('renders a text input with the search icon by default', () => {
    const fixture = TestBed.createComponent(SearchHostComponent);
    fixture.detectChanges();

    const input = getInput(fixture);

    expect(input).not.toBeNull();
    expect(input.type).toBe('text');
    expect(input.getAttribute('autocomplete')).toBe('off');
    expect(input.classList).toContain('neo-component');
    expect(input.classList).toContain('neo-border-shadow');
    expect(input.classList).toContain('neo-input');
    expect(input.classList).toContain('neo-input-search');
    expect(fixture.nativeElement.querySelector('svg.neo-input-search-icon')).not.toBeNull();
  });

  it('has no readonly, pattern, or inputmode bindings', () => {
    const fixture = TestBed.createComponent(SearchHostComponent);
    fixture.detectChanges();

    const input = getInput(fixture);

    expect(input.readOnly).toBeFalse();
    expect(input.getAttribute('pattern')).toBeNull();
    expect(input.getAttribute('inputmode')).toBeNull();
  });

  it('forwards the base inputs', () => {
    const fixture = TestBed.createComponent(SearchHostComponent);
    fixture.componentInstance.radius = 'lg';
    fixture.componentInstance.disabled = true;
    fixture.detectChanges();

    const input = getInput(fixture);

    expect(input.getAttribute('data-radius')).toBe('lg');
    expect(input.disabled).toBeTrue();
  });

  it('shows the label and hides the roll without templates', () => {
    const fixture = TestBed.createComponent(SearchHostComponent);
    fixture.detectChanges();

    const placeholder = fixture.nativeElement.querySelector(
      '.neo-input-placeholder',
    ) as HTMLElement;
    const label = placeholder.querySelector(
      '.neo-input-placeholder-label',
    ) as HTMLElement;

    expect(label.textContent?.trim()).toBe('Gotta search');
    expect(placeholder.querySelector('.neo-input-placeholder-roll')).toBeNull();
  });

  it('hides the custom placeholder on focus and shows it on blur', () => {
    const fixture = TestBed.createComponent(SearchHostComponent);
    fixture.detectChanges();
    document.body.appendChild(fixture.nativeElement);

    try {
      const input = getInput(fixture);
      const placeholder = fixture.nativeElement.querySelector(
        '.neo-input-placeholder',
      ) as HTMLElement;

      expect(getComputedStyle(placeholder).display).toBe('flex');

      input.focus();
      fixture.detectChanges();
      expect(getComputedStyle(placeholder).display).toBe('none');

      input.blur();
      fixture.detectChanges();
      expect(getComputedStyle(placeholder).display).toBe('flex');
    } finally {
      fixture.nativeElement.remove();
    }
  });

  it('hides the custom placeholder when there is no label and no template', () => {
    const fixture = TestBed.createComponent(SearchHostComponent);
    fixture.componentInstance.searchLabel = '';
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.neo-input-placeholder')).toBeNull();
  });

  it('renders each projected template as a roll item', () => {
    const fixture = TestBed.createComponent(SearchTemplateHostComponent);
    fixture.detectChanges();

    const item = fixture.nativeElement.querySelector(
      '.neo-input-placeholder-roll-item',
    ) as HTMLElement;
    const content = item.querySelector('em') as HTMLElement;

    expect(content).not.toBeNull();
    expect(content.textContent?.trim()).toBe('0-Hoopa');
    expect(
      fixture.nativeElement
        .querySelector('.neo-input-placeholder-roll')
        .classList.contains('neo-input-placeholder-roll-animated'),
    ).toBeFalse();
  });

  it('rolls the templates in a loop', fakeAsync(() => {
    const fixture = TestBed.createComponent(SearchTemplateHostComponent);
    fixture.componentInstance.items = ['Hoopa', 'Clodsire'];
    fixture.detectChanges();

    const roll = fixture.nativeElement.querySelector(
      '.neo-input-placeholder-roll',
    ) as HTMLElement;
    const activeText = () =>
      (
        fixture.nativeElement.querySelector(
          '.neo-input-placeholder-roll-item em',
        ) as HTMLElement
      ).textContent?.trim();

    expect(roll.classList).toContain('neo-input-placeholder-roll-animated');
    expect(activeText()).toBe('0-Hoopa');

    tick(3500);
    fixture.detectChanges();
    expect(activeText()).toBe('1-Clodsire');

    tick(3500);
    fixture.detectChanges();
    expect(activeText()).toBe('0-Hoopa');

    fixture.destroy();
    discardPeriodicTasks();
  }));

  it('emits the value after 300ms when it is longer than 3 chars with no space', fakeAsync(() => {
    const fixture = TestBed.createComponent(SearchEventsHostComponent);
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

    input.value = 'hoopa';
    input.dispatchEvent(new Event('input'));
    tick(299);
    expect(fixture.componentInstance.emitted).toEqual([]);

    tick(1);
    expect(fixture.componentInstance.emitted).toEqual(['hoopa']);
  }));

  it('emits the value at 3 chars and an empty string for shorter values or values with a space', fakeAsync(() => {
    const fixture = TestBed.createComponent(SearchEventsHostComponent);
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

    input.value = 'abc';
    input.dispatchEvent(new Event('input'));
    tick(300);
    expect(fixture.componentInstance.emitted).toEqual(['abc']);

    input.value = 'ab';
    input.dispatchEvent(new Event('input'));
    tick(300);
    expect(fixture.componentInstance.emitted).toEqual(['abc', '']);

    input.value = 'ab cd';
    input.dispatchEvent(new Event('input'));
    tick(300);
    expect(fixture.componentInstance.emitted).toEqual(['abc', '', '']);
  }));

  it('debounces the search event and emits only the last value', fakeAsync(() => {
    const fixture = TestBed.createComponent(SearchEventsHostComponent);
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;

    input.value = 'hoo';
    input.dispatchEvent(new Event('input'));
    tick(100);

    input.value = 'hoopa';
    input.dispatchEvent(new Event('input'));
    tick(299);
    expect(fixture.componentInstance.emitted).toEqual([]);

    tick(1);
    expect(fixture.componentInstance.emitted).toEqual(['hoopa']);
  }));

  it('renders suggestions with the template and emits the selected item', () => {
    const fixture = TestBed.createComponent(SearchEventsHostComponent);
    fixture.componentInstance.suggestions = ['pikachu', 'pichu'];
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll(
      '.neo-search-suggestion',
    ) as NodeListOf<HTMLButtonElement>;

    expect(buttons.length).toBe(2);
    expect(buttons[0].textContent?.trim()).toBe('0:pikachu');
    expect(buttons[1].textContent?.trim()).toBe('1:pichu');

    buttons[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selected).toEqual(['pichu']);
  });

  it('highlights the matched text in the suggestions only', fakeAsync(() => {
    const fixture = TestBed.createComponent(SearchEventsHostComponent);
    fixture.componentInstance.suggestions = ['abcdef', 'zzabc'];
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const highlights = (window as unknown as {
      CSS?: { highlights?: Map<string, Set<Range>> };
    }).CSS?.highlights;

    if (!highlights) {
      pending('CSS Custom Highlight API is not supported');
      return;
    }

    input.value = 'abc';
    input.dispatchEvent(new Event('input'));
    tick(300);
    fixture.detectChanges();

    const ranges = Array.from(highlights.get('neo-search-match') ?? []);
    const matchedText = ranges
      .filter((range) => range instanceof Range)
      .map((range) => range.toString());

    expect(matchedText).toEqual(['abc', 'abc']);
    expect(ranges.length).toBe(2);

    input.value = 'ab';
    input.dispatchEvent(new Event('input'));
    tick(300);
    fixture.detectChanges();

    expect(highlights.get('neo-search-match')?.size ?? 0).toBe(0);
  }));

  it('shows the empty template when a valid search has no suggestions', fakeAsync(() => {
    const fixture = TestBed.createComponent(SearchEventsHostComponent);
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const state = () =>
      fixture.nativeElement.querySelector('.neo-search-dropdown-state')?.textContent?.trim();

    input.value = 'abc';
    input.dispatchEvent(new Event('input'));
    tick(300);
    fixture.detectChanges();
    expect(state()).toBe('No results');

    // A short value closes the dropdown after the closing animation.
    const panel = fixture.nativeElement.querySelector(
      '.neo-search-dropdown-container',
    ) as HTMLElement;
    input.value = 'ab';
    input.dispatchEvent(new Event('input'));
    tick(300);
    fixture.detectChanges();
    expect(panel.classList).toContain('neo-search-dropdown-closing');

    tick(300);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.neo-search-dropdown')).toBeNull();
  }));

  it('keeps one dropdown panel open while loading, suggestions, and empty change', fakeAsync(() => {
    const fixture = TestBed.createComponent(SearchEventsHostComponent);
    fixture.componentInstance.loading = true;
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    const panel = fixture.nativeElement.querySelector(
      '.neo-search-dropdown',
    ) as HTMLElement;
    const container = fixture.nativeElement.querySelector(
      '.neo-search-dropdown-container',
    ) as HTMLElement;
    const childTag = () =>
      panel.firstElementChild?.tagName.toLowerCase();

    expect(panel.tagName.toLowerCase()).toBe('neo-search-dropdown');
    expect(panel.textContent?.trim()).toBe('Loading');
    expect(childTag()).toBe('neo-search-skeleton');

    fixture.componentInstance.loading = false;
    fixture.componentInstance.suggestions = ['abc'];
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.neo-search-dropdown')).toBe(panel);
    expect(container.classList).not.toContain('neo-search-dropdown-closing');
    expect(childTag()).toBe('neo-search-suggestion');

    input.value = 'abc';
    input.dispatchEvent(new Event('input'));
    tick(300);
    fixture.componentInstance.suggestions = [];
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.neo-search-dropdown')).toBe(panel);
    expect(container.classList).not.toContain('neo-search-dropdown-closing');
    expect(childTag()).toBe('neo-search-empty');
    expect(panel.textContent?.trim()).toBe('No results');
  }));

  it('shows the skeleton template while loading with no suggestions', () => {
    const fixture = TestBed.createComponent(SearchEventsHostComponent);
    fixture.componentInstance.loading = true;
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('.neo-search-dropdown-state')?.textContent?.trim(),
    ).toBe('Loading');

    fixture.componentInstance.suggestions = ['abc'];
    fixture.detectChanges();
    expect(
      fixture.nativeElement.querySelector('.neo-search-dropdown-state'),
    ).toBeNull();
  });

  it('shows a mask while the dropdown is open and removes it on select or clear', fakeAsync(() => {
    const fixture = TestBed.createComponent(SearchEventsHostComponent);
    fixture.componentInstance.suggestions = ['abc', 'abcd'];
    fixture.detectChanges();
    const mask = () => fixture.nativeElement.querySelector('.neo-search-mask');

    expect(mask()).not.toBeNull();

    const button = fixture.nativeElement.querySelector(
      '.neo-search-suggestion',
    ) as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    expect(mask()).toBeNull();

    tick(300);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.neo-search-dropdown')).toBeNull();

    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    input.value = 'abc';
    input.dispatchEvent(new Event('input'));
    tick(300);
    fixture.detectChanges();
    expect(mask()).not.toBeNull();

    input.value = '';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(mask()).toBeNull();
    tick(300);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.neo-search-dropdown')).toBeNull();
  }));

  it('adds the blink class on input', () => {
    const fixture = TestBed.createComponent(SearchHostComponent);
    fixture.detectChanges();

    const input = getInput(fixture);
    input.value = 'pika';
    input.dispatchEvent(new Event('input'));

    expect(input.classList).toContain('neo-input-blink');
  });
});
