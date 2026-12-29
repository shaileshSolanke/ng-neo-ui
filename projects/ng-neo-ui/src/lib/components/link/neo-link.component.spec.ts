import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NeoLinkComponent } from './neo-link.component';

@Component({
  standalone: true,
  imports: [NeoLinkComponent],
  template: `
    <a
      neoLink
      [variant]="variant"
      [size]="size"
      [disabled]="disabled"
      href="/docs"
    >
      Docs
    </a>
  `,
})
class LinkHostComponent {
  variant = 'default';
  size = 'md';
  disabled = false;
}

describe('NeoLinkComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LinkHostComponent],
    }).compileComponents();
  });

  it('creates a normal link by default', () => {
    const fixture = TestBed.createComponent(LinkHostComponent);
    fixture.detectChanges();

    const link = fixture.nativeElement.querySelector(
      'a',
    ) as HTMLAnchorElement;

    expect(link.getAttribute('href')).toBe('/docs');
    expect(link.getAttribute('aria-disabled')).toBeNull();
    expect(link.getAttribute('tabindex')).toBeNull();
    expect(link.textContent).toContain('Docs');
    expect(link.classList).toContain('neo-component');
    expect(link.classList).toContain('neo-link');
    expect(link.classList).not.toContain('neo-border-shadow');
  });

  it('binds variant and size to data attributes', () => {
    const fixture = TestBed.createComponent(LinkHostComponent);
    fixture.componentInstance.variant = 'info';
    fixture.componentInstance.size = 'lg';
    fixture.detectChanges();

    const link = fixture.nativeElement.querySelector(
      'a',
    ) as HTMLAnchorElement;

    expect(link.getAttribute('data-variant')).toBe('info');
    expect(link.getAttribute('data-size')).toBe('lg');
  });

  it('marks the link as disabled and blocks activation', () => {
    const fixture = TestBed.createComponent(LinkHostComponent);
    fixture.componentInstance.disabled = true;
    fixture.detectChanges();

    const link = fixture.nativeElement.querySelector(
      'a',
    ) as HTMLAnchorElement;
    const click = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
    });

    link.dispatchEvent(click);

    expect(link.getAttribute('aria-disabled')).toBe('true');
    expect(link.getAttribute('tabindex')).toBe('-1');
    expect(click.defaultPrevented).toBeTrue();
  });
});
