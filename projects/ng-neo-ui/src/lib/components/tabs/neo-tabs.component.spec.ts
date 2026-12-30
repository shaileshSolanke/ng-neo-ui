import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NeoTabComponent } from './components/neo-tab.component';
import { NeoTabsComponent } from './neo-tabs.component';

@Component({
  standalone: true,
  imports: [NeoTabsComponent, NeoTabComponent],
  template: `
    <neo-tabs [(active)]="active">
      <neo-tab label="First"><p>First body</p></neo-tab>
      <neo-tab label="Second"><p>Second body</p></neo-tab>
      <neo-tab label="Third"><p>Third body</p></neo-tab>
      <neo-tab label="Disabled" disabled><p>Disabled body</p></neo-tab>
    </neo-tabs>
  `,
})
class TabsHostComponent {
  active = 0;
}

describe('NeoTabsComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabsHostComponent],
    }).compileComponents();
  });

  function render(): {
    fixture: ReturnType<typeof TestBed.createComponent<TabsHostComponent>>;
    element: HTMLElement;
  } {
    const fixture = TestBed.createComponent(TabsHostComponent);
    fixture.detectChanges();
    fixture.detectChanges();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  it('renders a tab button for each neo-tab child', () => {
    const { element } = render();
    const tabs = element.querySelectorAll('[role="tab"]');

    expect(element.querySelector('neo-tabs')?.classList).toContain(
      'neo-component',
    );
    expect(element.querySelector('neo-tabs')?.classList).toContain('neo-tabs');
    expect(tabs.length).toBe(4);
    expect(Array.from(tabs).map((tab) => tab.textContent?.trim())).toEqual([
      'First',
      'Second',
      'Third',
      'Disabled',
    ]);
    expect(element.querySelector('[role="tablist"]')).not.toBeNull();
  });

  it('uses the outlined variant for the active tab and ghost for the others', () => {
    const { fixture, element } = render();
    const tabs = Array.from(
      element.querySelectorAll('[role="tab"]'),
    ) as HTMLButtonElement[];

    tabs.forEach((tab) => {
      expect(tab.classList).toContain('neo-button');
    });
    expect(tabs[0].getAttribute('data-variant')).toBe('outlined');
    expect(tabs[1].getAttribute('data-variant')).toBe('ghost');
    expect(tabs[2].getAttribute('data-variant')).toBe('ghost');
    expect(tabs[0].classList).toContain('neo-tabs-tab-active');
    expect(tabs[1].classList).not.toContain('neo-tabs-tab-active');

    tabs[1].click();
    fixture.detectChanges();
    fixture.detectChanges();

    expect(tabs[0].getAttribute('data-variant')).toBe('ghost');
    expect(tabs[1].getAttribute('data-variant')).toBe('outlined');
    expect(tabs[0].classList).not.toContain('neo-tabs-tab-active');
    expect(tabs[1].classList).toContain('neo-tabs-tab-active');
  });

  it('shows only the active panel', () => {
    const { element } = render();
    const panels = Array.from(
      element.querySelectorAll('[role="tabpanel"]'),
    ) as HTMLElement[];

    expect(panels[0].classList).toContain('neo-tabs-panel-active');
    expect(getComputedStyle(panels[0]).display).not.toBe('none');
    expect(getComputedStyle(panels[1]).display).toBe('none');
    expect(getComputedStyle(panels[2]).display).toBe('none');
    expect(panels[0].textContent).toContain('First body');
  });

  it('wraps each panel content in a card body', () => {
    const { element } = render();
    const panels = Array.from(
      element.querySelectorAll('[role="tabpanel"]'),
    ) as HTMLElement[];

    panels.forEach((panel) => {
      const card = panel.querySelector('neo-card') as HTMLElement;

      expect(card).not.toBeNull();
      expect(card.classList).toContain('neo-card');
      expect(card.querySelector('.neo-card-body')).not.toBeNull();
      expect(card.querySelector('.neo-card-header')?.textContent?.trim()).toBe(
        '',
      );
      expect(card.querySelector('.neo-card-footer')?.textContent?.trim()).toBe(
        '',
      );
    });
    expect(panels[0].querySelector('.neo-card-body')?.textContent).toContain(
      'First body',
    );
  });

  it('sets aria attributes that link tabs and panels', () => {
    const { element } = render();
    const tabs = Array.from(
      element.querySelectorAll('[role="tab"]'),
    ) as HTMLElement[];
    const panel = element.querySelector('[role="tabpanel"]') as HTMLElement;

    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(tabs[1].getAttribute('aria-selected')).toBe('false');
    expect(tabs[0].getAttribute('aria-controls')).toBe(panel.id);
    expect(panel.getAttribute('aria-labelledby')).toBe(tabs[0].id);
    expect(tabs[0].getAttribute('tabindex')).toBe('0');
    expect(tabs[1].getAttribute('tabindex')).toBe('-1');
  });

  it('selects a tab on click and updates the active model', () => {
    const { fixture, element } = render();
    const tabs = Array.from(
      element.querySelectorAll('[role="tab"]'),
    ) as HTMLButtonElement[];
    const panels = Array.from(
      element.querySelectorAll('[role="tabpanel"]'),
    ) as HTMLElement[];

    tabs[1].click();
    fixture.detectChanges();
    fixture.detectChanges();

    expect(fixture.componentInstance.active).toBe(1);
    expect(tabs[1].getAttribute('aria-selected')).toBe('true');
    expect(panels[1].classList).toContain('neo-tabs-panel-active');
    expect(getComputedStyle(panels[1]).display).not.toBe('none');
    expect(getComputedStyle(panels[0]).display).toBe('none');
  });

  it('shows the panel for the active input value', () => {
    const { fixture, element } = render();
    fixture.componentInstance.active = 2;
    fixture.detectChanges();
    fixture.detectChanges();

    const panels = Array.from(
      element.querySelectorAll('[role="tabpanel"]'),
    ) as HTMLElement[];

    expect(panels[2].classList).toContain('neo-tabs-panel-active');
    expect(getComputedStyle(panels[2]).display).not.toBe('none');
    expect(getComputedStyle(panels[0]).display).toBe('none');
  });

  it('ignores a click on a disabled tab', () => {
    const { fixture, element } = render();
    const tabs = Array.from(
      element.querySelectorAll('[role="tab"]'),
    ) as HTMLButtonElement[];

    expect(tabs[3].disabled).toBeTrue();
    tabs[3].click();
    fixture.detectChanges();
    fixture.detectChanges();

    expect(fixture.componentInstance.active).toBe(0);
  });

  it('moves between enabled tabs with arrow keys, Home and End', () => {
    const { fixture, element } = render();
    const tabs = Array.from(
      element.querySelectorAll('[role="tab"]'),
    ) as HTMLButtonElement[];

    tabs[0].dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }),
    );
    fixture.detectChanges();
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(1);

    tabs[1].dispatchEvent(
      new KeyboardEvent('keydown', { key: 'End', bubbles: true }),
    );
    fixture.detectChanges();
    fixture.detectChanges();
    // The last tab is disabled, so End moves to the last enabled tab.
    expect(fixture.componentInstance.active).toBe(2);

    tabs[2].dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }),
    );
    fixture.detectChanges();
    fixture.detectChanges();
    // ArrowRight wraps to the first tab and skips the disabled one.
    expect(fixture.componentInstance.active).toBe(0);

    tabs[0].dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }),
    );
    fixture.detectChanges();
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(2);

    tabs[2].dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Home', bubbles: true }),
    );
    fixture.detectChanges();
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(0);
  });
});
