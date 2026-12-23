import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NeoDividerComponent } from './divider.component';

@Component({
  standalone: true,
  imports: [NeoDividerComponent],
  template: `
    <neo-divider
      [orientation]="orientation"
      [variant]="variant"
      [margin]="margin"
    ></neo-divider>
  `,
})
class DividerHostComponent {
  orientation = 'horizontal';
  variant = 'default';
  margin = 'md';
}

describe('NeoDividerComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DividerHostComponent],
    }).compileComponents();
  });

  function render(): {
    fixture: ReturnType<typeof TestBed.createComponent<DividerHostComponent>>;
    element: HTMLElement;
  } {
    const fixture = TestBed.createComponent(DividerHostComponent);
    fixture.detectChanges();
    return {
      fixture,
      element: fixture.nativeElement.querySelector(
        'neo-divider',
      ) as HTMLElement,
    };
  }

  it('creates a horizontal separator by default', () => {
    const { element } = render();

    expect(element.getAttribute('role')).toBe('separator');
    expect(element.getAttribute('aria-orientation')).toBe('horizontal');
    expect(element.getAttribute('data-orientation')).toBe('horizontal');
    expect(element.getAttribute('data-variant')).toBe('default');
    expect(element.getAttribute('data-margin')).toBe('md');
    expect(element.classList).toContain('neo-component');
    expect(element.classList).toContain('neo-divider');
    const style = getComputedStyle(element);
    expect(style.display).toBe('block');
    expect(style.borderBottomWidth).toBe('2px');
    expect(style.borderBottomStyle).toBe('solid');
    expect(parseFloat(style.marginTop)).toBeGreaterThan(0);
    expect(parseFloat(style.marginBottom)).toBeGreaterThan(0);
    expect(parseFloat(style.marginLeft)).toBe(0);
  });

  it('renders a vertical divider', () => {
    const { fixture, element } = render();
    fixture.componentInstance.orientation = 'vertical';
    fixture.detectChanges();

    expect(element.getAttribute('aria-orientation')).toBe('vertical');
    expect(element.getAttribute('data-orientation')).toBe('vertical');
    const style = getComputedStyle(element);
    expect(style.display).toBe('inline-block');
    expect(style.borderLeftWidth).toBe('2px');
    expect(style.borderLeftStyle).toBe('solid');
    expect(style.borderBottomWidth).toBe('0px');
    expect(parseFloat(style.marginLeft)).toBeGreaterThan(0);
    expect(parseFloat(style.marginRight)).toBeGreaterThan(0);
    expect(parseFloat(style.marginTop)).toBe(0);
  });

  it('binds the variant to a data attribute', () => {
    const { fixture, element } = render();
    fixture.componentInstance.variant = 'muted';
    fixture.detectChanges();

    expect(element.getAttribute('data-variant')).toBe('muted');
  });

  it('changes the horizontal margin with the margin input', () => {
    const cases: readonly [string, number][] = [
      ['sm', 0.25],
      ['lg', 0.75],
      ['xl', 1],
    ];

    for (const [margin, em] of cases) {
      const { fixture, element } = render();
      fixture.componentInstance.margin = margin;
      fixture.detectChanges();

      expect(element.getAttribute('data-margin')).toBe(margin);
      const style = getComputedStyle(element);
      expect(parseFloat(style.marginTop)).toBeCloseTo(
        em * parseFloat(style.fontSize),
        1,
      );
      expect(parseFloat(style.marginBottom)).toBeCloseTo(
        em * parseFloat(style.fontSize),
        1,
      );
    }
  });

  it('keeps the divider free of text content', () => {
    const { element } = render();

    expect(element.textContent?.trim()).toBe('');
  });
});
