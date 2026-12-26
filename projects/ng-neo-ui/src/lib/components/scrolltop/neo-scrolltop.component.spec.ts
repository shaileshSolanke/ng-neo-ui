import { Component } from '@angular/core';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NeoScrolltopComponent } from './neo-scrolltop.component';

@Component({
  standalone: true,
  imports: [NeoScrolltopComponent],
  template: `<neo-scrolltop />`,
})
class ScrolltopHostComponent {}

@Component({
  standalone: true,
  imports: [NeoScrolltopComponent],
  template: `
    <div class="scroll-parent" style="overflow-y: auto; height: 100px">
      <neo-scrolltop target="parent" behavior="auto" />
    </div>
  `,
})
class ScrolltopParentHostComponent {}

describe('NeoScrolltopComponent', () => {
  it('renders a fixed button with the default label and classes', () => {
    const fixture = TestBed.createComponent(ScrolltopHostComponent);
    fixture.detectChanges();

    const host = fixture.nativeElement.querySelector('neo-scrolltop') as HTMLElement;
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

    expect(button.getAttribute('type')).toBe('button');
    expect(button.getAttribute('aria-label')).toBe('Back to top');
    expect(host.classList).toContain('neo-component');
    expect(host.classList).toContain('neo-scrolltop');
    expect(host.getAttribute('data-target')).toBe('window');
    expect(host.getAttribute('data-behavior')).toBe('smooth');
    expect(host.classList).not.toContain('neo-scrolltop-show');
  });

  it('scrolls the window with smooth behavior by default', () => {
    const fixture = TestBed.createComponent(ScrolltopHostComponent);
    fixture.detectChanges();
    const scrollSpy = spyOn(window, 'scrollTo');

    (fixture.nativeElement.querySelector('button') as HTMLButtonElement).click();

    expect(scrollSpy).toHaveBeenCalled();
    expect(scrollSpy.calls.mostRecent().args as unknown[]).toEqual([
      { top: 0, behavior: 'smooth' },
    ]);
  });

  it('scrolls the nearest scrollable parent with the chosen behavior', () => {
    const fixture = TestBed.createComponent(ScrolltopParentHostComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();

    try {
      const parent = fixture.nativeElement.querySelector(
        '.scroll-parent',
      ) as HTMLElement;
      const button = fixture.nativeElement.querySelector(
        'button',
      ) as HTMLButtonElement;
      const scrollSpy = spyOn(parent, 'scrollTo');

      expect(button.getAttribute('aria-label')).toBe('Back to top');
      button.click();

      expect(scrollSpy).toHaveBeenCalled();
      expect(scrollSpy.calls.mostRecent().args as unknown[]).toEqual([
        { top: 0, behavior: 'auto' },
      ]);
    } finally {
      fixture.nativeElement.remove();
    }
  });

  it('shows the button only after half of the scroll range', fakeAsync(() => {
    const fixture = TestBed.createComponent(ScrolltopParentHostComponent);
    document.body.appendChild(fixture.nativeElement);
    fixture.detectChanges();

    try {
      const parent = fixture.nativeElement.querySelector(
        '.scroll-parent',
      ) as HTMLElement;
      const host = fixture.nativeElement.querySelector(
        'neo-scrolltop',
      ) as HTMLElement;
      let scrollTop = 0;

      Object.defineProperty(parent, 'scrollHeight', {
        value: 1000,
        configurable: true,
      });
      Object.defineProperty(parent, 'clientHeight', {
        value: 200,
        configurable: true,
      });
      Object.defineProperty(parent, 'scrollTop', {
        get: () => scrollTop,
        set: (value: number) => {
          scrollTop = value;
        },
        configurable: true,
      });

      expect(host.classList).not.toContain('neo-scrolltop-show');

      scrollTop = 399;
      parent.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();
      expect(host.classList).not.toContain('neo-scrolltop-show');

      scrollTop = 400;
      parent.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();
      expect(host.classList).toContain('neo-scrolltop-show');
      expect(host.classList).not.toContain('neo-scrolltop-closing');

      scrollTop = 0;
      parent.dispatchEvent(new Event('scroll'));
      fixture.detectChanges();
      expect(host.classList).not.toContain('neo-scrolltop-show');
      expect(host.classList).toContain('neo-scrolltop-closing');

      tick(299);
      fixture.detectChanges();
      expect(host.classList).toContain('neo-scrolltop-closing');

      tick(1);
      fixture.detectChanges();
      expect(host.classList).not.toContain('neo-scrolltop-closing');
      fixture.destroy();
    } finally {
      fixture.nativeElement.remove();
    }
  }));
});
