import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NeoInputComponent } from './neo-input.component';

@Component({
  standalone: true,
  imports: [NeoInputComponent],
  template: `
    <neo-input
      [radius]="radius"
      [disabled]="disabled"
      [readonly]="readonly"
      type="text"
      placeholder="Type here"
      value="hello"
    />
  `,
})
class TextHostComponent {
  radius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full' = 'md';
  disabled = false;
  readonly = false;
}

describe('NeoInputComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TextHostComponent],
    }).compileComponents();
  });

  function getInput(fixture: ReturnType<typeof TestBed.createComponent<TextHostComponent>>) {
    return fixture.nativeElement.querySelector('input') as HTMLInputElement;
  }

  it('renders an input with the border-shadow and text classes', () => {
    const fixture = TestBed.createComponent(TextHostComponent);
    fixture.detectChanges();

    const input = getInput(fixture);

    expect(input).not.toBeNull();
    expect(input.classList).toContain('neo-component');
    expect(input.classList).toContain('neo-border-shadow');
    expect(input.classList).toContain('neo-input');
    expect(input.getAttribute('data-radius')).toBe('md');
    expect(input.type).toBe('text');
    expect(input.placeholder).toBe('Type here');
    expect(input.value).toBe('hello');
    expect(fixture.nativeElement.querySelector('svg')).toBeNull();
  });

  it('updates the radius attribute from the signal input', () => {
    const fixture = TestBed.createComponent(TextHostComponent);
    fixture.componentInstance.radius = 'full';
    fixture.detectChanges();

    expect(getInput(fixture).getAttribute('data-radius')).toBe('full');
  });

  it('has no search icon or custom placeholder', () => {
    const fixture = TestBed.createComponent(TextHostComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.neo-input-search-icon')).toBeNull();
    expect(fixture.nativeElement.querySelector('.neo-input-placeholder')).toBeNull();
  });

  it('forwards disabled and readonly inputs to the native input', () => {
    const fixture = TestBed.createComponent(TextHostComponent);
    fixture.componentInstance.disabled = true;
    fixture.componentInstance.readonly = true;
    fixture.detectChanges();

    const input = getInput(fixture);

    expect(input.disabled).toBeTrue();
    expect(input.readOnly).toBeTrue();
  });

  it('adds the blink class on each input event', () => {
    const fixture = TestBed.createComponent(TextHostComponent);
    fixture.detectChanges();

    const input = getInput(fixture);
    input.value = 'a';
    input.dispatchEvent(new Event('input'));

    expect(input.classList).toContain('neo-input-blink');

    input.classList.remove('neo-input-blink');
    input.value = 'ab';
    input.dispatchEvent(new Event('input'));

    expect(input.classList).toContain('neo-input-blink');
  });

  it('does not add the blink class when readonly or disabled', () => {
    const fixture = TestBed.createComponent(TextHostComponent);
    fixture.componentInstance.readonly = true;
    fixture.detectChanges();

    let input = getInput(fixture);
    input.dispatchEvent(new Event('input'));
    expect(input.classList).not.toContain('neo-input-blink');

    fixture.componentInstance.readonly = false;
    fixture.componentInstance.disabled = true;
    fixture.detectChanges();

    input = getInput(fixture);
    input.dispatchEvent(new Event('input'));
    expect(input.classList).not.toContain('neo-input-blink');
  });
});
