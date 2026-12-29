import { Component } from '@angular/core';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NeoButtonComponent } from '../button/neo-button.component';
import { NeoTooltipDirective } from './neo-tooltip.directive';

@Component({
  standalone: true,
  imports: [NeoButtonComponent, NeoTooltipDirective],
  template: `
    <button
      neoButton
      neoTooltip="Save changes"
      tooltipPosition="bottom"
      [tooltipDelay]="0"
    >
      Save
    </button>
  `,
})
class TooltipHostComponent {}

@Component({
  standalone: true,
  imports: [NeoTooltipDirective],
  template: `<button neoTooltip="Delayed tooltip">Save</button>`,
})
class DelayedTooltipHostComponent {}

@Component({
  standalone: true,
  imports: [NeoTooltipDirective],
  template: `<button neoTooltip="   " [tooltipDelay]="0">Save</button>`,
})
class EmptyTooltipHostComponent {}

@Component({
  standalone: true,
  imports: [NeoTooltipDirective],
  template: `
    <button neoTooltip="Shows on click" tooltipTrigger="click">Save</button>
    <span class="outside">Outside</span>
  `,
})
class ClickTooltipHostComponent {}

describe('NeoTooltipDirective', () => {
  afterEach(() => {
    document
      .querySelectorAll('.neo-tooltip-bubble')
      .forEach((bubble) => bubble.remove());
  });

  function getBubble(): HTMLElement | null {
    return document.querySelector('.neo-tooltip-bubble');
  }

  it('works together with the button component', () => {
    const fixture = TestBed.createComponent(TooltipHostComponent);
    fixture.detectChanges();

    const host = fixture.nativeElement.querySelector('button') as HTMLElement;

    expect(host.classList).toContain('neo-component');
    expect(host.classList).toContain('neo-button');
    expect(getBubble()).toBeNull();
    fixture.destroy();
  });

  it('shows the bubble on hover and hides it on mouse leave', () => {
    const fixture = TestBed.createComponent(TooltipHostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector('button') as HTMLElement;

    host.dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();

    const bubble = getBubble();

    expect(bubble).not.toBeNull();
    expect(bubble!.textContent).toBe('Save changes');
    expect(bubble!.getAttribute('role')).toBe('tooltip');
    expect(bubble!.getAttribute('data-position')).toBe('bottom');
    expect(bubble!.style.left).not.toBe('');
    expect(bubble!.style.top).not.toBe('');
    expect(host.getAttribute('aria-describedby')).toBe(bubble!.id);

    host.dispatchEvent(new Event('mouseleave'));
    fixture.detectChanges();

    expect(getBubble()).toBeNull();
    expect(host.hasAttribute('aria-describedby')).toBe(false);
    fixture.destroy();
  });

  it('shows the bubble on focus and hides it on Escape', () => {
    const fixture = TestBed.createComponent(TooltipHostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector('button') as HTMLElement;

    host.dispatchEvent(new Event('focusin'));
    fixture.detectChanges();
    expect(getBubble()).not.toBeNull();

    host.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(getBubble()).toBeNull();
    expect(host.hasAttribute('aria-describedby')).toBe(false);
    fixture.destroy();
  });

  it('shows after the delay', fakeAsync(() => {
    const fixture = TestBed.createComponent(DelayedTooltipHostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector('button') as HTMLElement;

    host.dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();
    tick(149);
    expect(getBubble()).toBeNull();

    tick(1);
    expect(getBubble()?.textContent).toBe('Delayed tooltip');

    host.dispatchEvent(new Event('mouseleave'));
    fixture.destroy();
  }));

  it('does not show on hover when the trigger is click', () => {
    const fixture = TestBed.createComponent(ClickTooltipHostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector('button') as HTMLElement;

    host.dispatchEvent(new Event('mouseenter'));
    host.dispatchEvent(new Event('focusin'));
    fixture.detectChanges();

    expect(getBubble()).toBeNull();
    fixture.destroy();
  });

  it('toggles the bubble on click, hides on outside click and Escape', () => {
    const fixture = TestBed.createComponent(ClickTooltipHostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector('button') as HTMLElement;
    const outside = fixture.nativeElement.querySelector(
      '.outside',
    ) as HTMLElement;

    host.click();
    fixture.detectChanges();
    expect(getBubble()?.textContent).toBe('Shows on click');

    host.click();
    fixture.detectChanges();
    expect(getBubble()).toBeNull();

    host.click();
    fixture.detectChanges();
    expect(getBubble()).not.toBeNull();

    outside.click();
    fixture.detectChanges();
    expect(getBubble()).toBeNull();

    host.click();
    fixture.detectChanges();
    expect(getBubble()).not.toBeNull();

    host.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(getBubble()).toBeNull();
    fixture.destroy();
  });

  it('does not show a tooltip for empty text', fakeAsync(() => {
    const fixture = TestBed.createComponent(EmptyTooltipHostComponent);
    fixture.detectChanges();
    const host = fixture.nativeElement.querySelector('button') as HTMLElement;

    host.dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();
    tick(500);

    expect(getBubble()).toBeNull();
    fixture.destroy();
  }));
});
