import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NeoCardComponent } from './neo-card.component';

@Component({
  standalone: true,
  imports: [NeoCardComponent],
  template: `
    <neo-card
      [header]="header"
      [subheader]="subheader"
      [clickable]="clickable"
      [disabled]="disabled"
      [padding]="padding"
      [radius]="radius"
      (click)="clicked = clicked + 1"
    >
      @if (headerSlot) {
        <span neoCardHeader>Custom header</span>
      }
      <p>Body text</p>
      <button neoCardFooter>Action</button>
    </neo-card>
  `,
})
class CardHostComponent {
  header = 'Title';
  subheader = 'Subtitle';
  headerSlot = false;
  clickable = false;
  disabled = false;
  padding = 'md';
  radius = 'lg';
  clicked = 0;
}

describe('NeoCardComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardHostComponent],
    }).compileComponents();
  });

  it('renders header, body and footer content', () => {
    const fixture = TestBed.createComponent(CardHostComponent);
    fixture.detectChanges();

    const card = fixture.nativeElement.querySelector(
      'neo-card',
    ) as HTMLElement;

    expect(card.classList).toContain('neo-component');
    expect(card.classList).toContain('neo-border-shadow');
    expect(card.classList).toContain('neo-card');
    expect(card.querySelector('h2')?.textContent).toBe('Title');
    expect(card.querySelector('.neo-card-subheader')?.textContent).toBe(
      'Subtitle',
    );
    expect(card.querySelector('.neo-card-body')?.textContent).toContain(
      'Body text',
    );
    expect(card.querySelector('.neo-card-footer')?.textContent).toContain(
      'Action',
    );
  });

  it('is not focusable by default', () => {
    const fixture = TestBed.createComponent(CardHostComponent);
    fixture.detectChanges();

    const card = fixture.nativeElement.querySelector(
      'neo-card',
    ) as HTMLElement;

    expect(card.classList).not.toContain('neo-card-clickable');
    expect(card.getAttribute('tabindex')).toBeNull();
    expect(card.getAttribute('role')).toBeNull();
  });

  it('is clickable and keyboard activatable when clickable is true', () => {
    const fixture = TestBed.createComponent(CardHostComponent);
    fixture.componentInstance.clickable = true;
    fixture.detectChanges();

    const card = fixture.nativeElement.querySelector(
      'neo-card',
    ) as HTMLElement;

    expect(card.classList).toContain('neo-card-clickable');
    expect(card.classList).toContain('neo-clickable');
    expect(card.getAttribute('tabindex')).toBe('0');
    expect(card.getAttribute('role')).toBe('button');

    card.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));

    expect(fixture.componentInstance.clicked).toBe(1);
  });

  it('sets padding and radius attributes', () => {
    const fixture = TestBed.createComponent(CardHostComponent);
    fixture.componentInstance.padding = 'lg';
    fixture.componentInstance.radius = 'none';
    fixture.detectChanges();

    const card = fixture.nativeElement.querySelector(
      'neo-card',
    ) as HTMLElement;

    expect(card.getAttribute('data-padding')).toBe('lg');
    expect(card.getAttribute('data-radius')).toBe('none');
  });

  it('blocks click and keyboard activation when disabled', () => {
    const fixture = TestBed.createComponent(CardHostComponent);
    fixture.componentInstance.clickable = true;
    fixture.componentInstance.disabled = true;
    fixture.detectChanges();

    const card = fixture.nativeElement.querySelector(
      'neo-card',
    ) as HTMLElement;

    expect(card.getAttribute('aria-disabled')).toBe('true');
    expect(card.getAttribute('tabindex')).toBeNull();

    card.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    card.click();

    expect(fixture.componentInstance.clicked).toBe(0);
  });

  it('renders projected neoCardHeader content in the header', () => {
    const fixture = TestBed.createComponent(CardHostComponent);
    fixture.componentInstance.header = '';
    fixture.componentInstance.subheader = '';
    fixture.componentInstance.headerSlot = true;
    fixture.detectChanges();

    const card = fixture.nativeElement.querySelector(
      'neo-card',
    ) as HTMLElement;

    const header = card.querySelector('.neo-card-header') as HTMLElement;

    expect(header).not.toBeNull();
    expect(getComputedStyle(header).display).not.toBe('none');
    expect(header.textContent).toContain('Custom header');
    expect(header.querySelector('h2')).toBeNull();
    expect(card.querySelector('.neo-card-body')?.textContent).not.toContain(
      'Custom header',
    );
  });

  it('hides the header when header, subheader and header slot are empty', () => {
    const fixture = TestBed.createComponent(CardHostComponent);
    fixture.componentInstance.header = '';
    fixture.componentInstance.subheader = '';
    fixture.detectChanges();

    const card = fixture.nativeElement.querySelector(
      'neo-card',
    ) as HTMLElement;
    const header = card.querySelector('.neo-card-header') as HTMLElement;

    expect(getComputedStyle(header).display).toBe('none');
  });
});
