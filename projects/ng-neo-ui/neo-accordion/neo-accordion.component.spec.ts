import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NeoAccordionItemComponent } from './components/neo-accordion-item.component';
import { NeoAccordionComponent } from './neo-accordion.component';

@Component({
  standalone: true,
  imports: [NeoAccordionComponent, NeoAccordionItemComponent],
  template: `
    <neo-accordion>
      <neo-accordion-item label="First"><p>First answer</p></neo-accordion-item>
      <neo-accordion-item label="Second" [(expanded)]="secondExpanded">
        <p>Second answer</p>
      </neo-accordion-item>
    </neo-accordion>
  `,
})
class AccordionHostComponent {
  secondExpanded = false;
}

@Component({
  standalone: true,
  imports: [NeoAccordionComponent, NeoAccordionItemComponent],
  template: `
    <neo-accordion multiple>
      <neo-accordion-item label="First"><p>First answer</p></neo-accordion-item>
      <neo-accordion-item label="Second"><p>Second answer</p></neo-accordion-item>
    </neo-accordion>
  `,
})
class AccordionMultipleHostComponent {}

describe('NeoAccordionComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccordionHostComponent],
    }).compileComponents();
  });

  function render(): {
    fixture: ReturnType<typeof TestBed.createComponent<AccordionHostComponent>>;
    element: HTMLElement;
  } {
    const fixture = TestBed.createComponent(AccordionHostComponent);
    fixture.detectChanges();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  it('renders the accordion and one item for each child', () => {
    const { element } = render();
    const accordion = element.querySelector('neo-accordion') as HTMLElement;
    const items = element.querySelectorAll('neo-accordion-item');

    expect(accordion.classList).toContain('neo-component');
    expect(accordion.classList).toContain('neo-accordion');
    expect(items.length).toBe(2);
    expect(items[0].classList).toContain('neo-accordion-item');
    expect(items[0].classList).toContain('neo-border-shadow');
    expect(
      Array.from(element.querySelectorAll('.neo-accordion-label')).map((item) =>
        item.textContent?.trim(),
      ),
    ).toEqual(['First', 'Second']);
  });

  it('starts closed and opens on header click', () => {
    const { fixture, element } = render();
    const item = element.querySelectorAll('neo-accordion-item')[0] as HTMLElement;
    const trigger = item.querySelector(
      '.neo-accordion-trigger',
    ) as HTMLButtonElement;
    const panel = item.querySelector('.neo-accordion-panel') as HTMLElement;

    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(item.classList).not.toContain('neo-accordion-item-open');
    expect(getComputedStyle(panel).visibility).toBe('hidden');

    trigger.click();
    fixture.detectChanges();

    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(item.classList).toContain('neo-accordion-item-open');
    expect(getComputedStyle(panel).visibility).toBe('visible');
  });

  it('links each header button and panel with aria attributes', () => {
    const { element } = render();
    const item = element.querySelectorAll('neo-accordion-item')[0] as HTMLElement;
    const trigger = item.querySelector(
      '.neo-accordion-trigger',
    ) as HTMLButtonElement;
    const panel = item.querySelector('.neo-accordion-panel') as HTMLElement;

    expect(trigger.getAttribute('aria-controls')).toBe(panel.id);
    expect(panel.getAttribute('aria-labelledby')).toBe(trigger.id);
    expect(panel.getAttribute('role')).toBe('region');
  });

  it('closes the other item when a new item opens', () => {
    const { fixture, element } = render();
    const items = Array.from(
      element.querySelectorAll('neo-accordion-item'),
    ) as HTMLElement[];
    const triggers = items.map(
      (item) => item.querySelector('.neo-accordion-trigger') as HTMLButtonElement,
    );

    triggers[0].click();
    fixture.detectChanges();
    expect(items[0].classList).toContain('neo-accordion-item-open');

    triggers[1].click();
    fixture.detectChanges();
    fixture.detectChanges();

    expect(items[0].classList).not.toContain('neo-accordion-item-open');
    expect(items[1].classList).toContain('neo-accordion-item-open');
    expect(fixture.componentInstance.secondExpanded).toBeTrue();
  });

  it('allows more than one open item when multiple is true', () => {
    const fixture = TestBed.createComponent(AccordionMultipleHostComponent);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const items = Array.from(
      element.querySelectorAll('neo-accordion-item'),
    ) as HTMLElement[];
    const triggers = items.map(
      (item) => item.querySelector('.neo-accordion-trigger') as HTMLButtonElement,
    );

    triggers[0].click();
    triggers[1].click();
    fixture.detectChanges();

    expect(items[0].classList).toContain('neo-accordion-item-open');
    expect(items[1].classList).toContain('neo-accordion-item-open');
  });

  it('opens an item when the expanded binding is true', () => {
    const { fixture, element } = render();
    fixture.componentInstance.secondExpanded = true;
    fixture.detectChanges();

    const item = element.querySelectorAll('neo-accordion-item')[1] as HTMLElement;
    const trigger = item.querySelector(
      '.neo-accordion-trigger',
    ) as HTMLButtonElement;

    expect(item.classList).toContain('neo-accordion-item-open');
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
  });
});
