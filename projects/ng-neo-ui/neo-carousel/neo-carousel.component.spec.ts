import { Component } from '@angular/core';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NeoCarouselSlideComponent } from './components/neo-carousel-slide.component';
import { NeoCarouselComponent } from './neo-carousel.component';

@Component({
  standalone: true,
  imports: [NeoCarouselComponent, NeoCarouselSlideComponent],
  template: `
    <neo-carousel
      [(active)]="active"
      [loop]="loop"
      [visible]="visible"
      [autoplay]="autoplay"
      [interval]="interval"
    >
      <neo-carousel-slide label="First"><p>First body</p></neo-carousel-slide>
      <neo-carousel-slide label="Second"><p>Second body</p></neo-carousel-slide>
      <neo-carousel-slide label="Third"><p>Third body</p></neo-carousel-slide>
    </neo-carousel>
  `,
})
class CarouselHostComponent {
  active = 0;
  loop = true;
  visible = 1;
  autoplay = false;
  interval = 3000;
}

describe('NeoCarouselComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarouselHostComponent],
    }).compileComponents();
  });

  function render(): {
    fixture: ReturnType<typeof TestBed.createComponent<CarouselHostComponent>>;
    element: HTMLElement;
  } {
    const fixture = TestBed.createComponent(CarouselHostComponent);
    fixture.detectChanges();
    fixture.detectChanges();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  it('renders one slide for each neo-carousel-slide child and shows the active one', () => {
    const { element } = render();
    const slides = Array.from(
      element.querySelectorAll('[aria-roledescription="slide"]'),
    ) as HTMLElement[];

    expect(element.querySelector('neo-carousel')?.classList).toContain(
      'neo-component',
    );
    expect(slides.length).toBe(3);
    expect(slides[0].classList).toContain('neo-carousel-slide-active');
    expect(getComputedStyle(slides[0]).display).not.toBe('none');
    expect(getComputedStyle(slides[1]).display).toBe('none');
    expect(slides[0].getAttribute('aria-label')).toBe('First');
  });

  it('moves to the next and previous slide with the control buttons', () => {
    const { fixture, element } = render();
    const next = element.querySelector(
      '.neo-carousel-next',
    ) as HTMLButtonElement;
    const previous = element.querySelector(
      '.neo-carousel-previous',
    ) as HTMLButtonElement;

    next.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(1);

    previous.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(0);

    previous.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(2);
  });

  it('stops at the ends when loop is false', () => {
    const { fixture, element } = render();
    fixture.componentInstance.loop = false;
    fixture.detectChanges();

    const next = element.querySelector(
      '.neo-carousel-next',
    ) as HTMLButtonElement;
    const previous = element.querySelector(
      '.neo-carousel-previous',
    ) as HTMLButtonElement;

    expect(previous.disabled).toBeTrue();
    next.click();
    fixture.detectChanges();
    next.click();
    fixture.detectChanges();
    next.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.active).toBe(2);
    expect(next.disabled).toBeTrue();
  });

  it('shows the number of slides set by visible', () => {
    const { fixture, element } = render();
    fixture.componentInstance.visible = 2;
    fixture.detectChanges();

    const slides = Array.from(
      element.querySelectorAll('[aria-roledescription="slide"]'),
    ) as HTMLElement[];

    expect(getComputedStyle(slides[0]).display).not.toBe('none');
    expect(getComputedStyle(slides[1]).display).not.toBe('none');
    expect(getComputedStyle(slides[2]).display).toBe('none');

    (element.querySelector('.neo-carousel-next') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(1);
    expect(getComputedStyle(slides[0]).display).toBe('none');
    expect(getComputedStyle(slides[1]).display).not.toBe('none');
    expect(getComputedStyle(slides[2]).display).not.toBe('none');
    // Both visible slides restart the animation.
    const first = getComputedStyle(slides[1]).animationName;
    const second = getComputedStyle(slides[2]).animationName;
    expect(first).not.toBe('none');
    expect(first).toBe(second);
  });

  it('shows a padded slide counter and updates it when the slide changes', () => {
    const { fixture, element } = render();
    const counter = () =>
      element.querySelector('.neo-carousel-counter')?.textContent?.trim();

    expect(counter()).toBe('1/3');

    (element.querySelector('.neo-carousel-next') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(counter()).toBe('2/3');
  });

  it('moves to the next slide on each interval when autoplay is true', fakeAsync(() => {
    const { fixture, element } = render();
    fixture.componentInstance.autoplay = true;
    fixture.componentInstance.interval = 1000;
    fixture.detectChanges();

    tick(1000);
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(1);

    tick(1000);
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(2);

    tick(1000);
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(0);
    expect(element.querySelector('.neo-carousel-counter')?.textContent?.trim()).toBe('1/3');

    fixture.componentInstance.autoplay = false;
    fixture.detectChanges();
    tick(5000);
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(0);
    fixture.destroy();
  }));

  it('moves between slides with arrow keys, Home and End', () => {
    const { fixture, element } = render();
    const carousel = element.querySelector('neo-carousel') as HTMLElement;

    carousel.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }),
    );
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(1);

    carousel.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'End', bubbles: true }),
    );
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(2);

    carousel.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Home', bubbles: true }),
    );
    fixture.detectChanges();
    expect(fixture.componentInstance.active).toBe(0);
  });
});
