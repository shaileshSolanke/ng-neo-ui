import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NeoSliderComponent } from './neo-slider.component';

@Component({
  standalone: true,
  imports: [NeoSliderComponent],
  template: `
    <neo-slider
      [min]="min"
      [max]="max"
      [step]="step"
      [(value)]="value"
      [disabled]="disabled"
      [showValue]="showValue"
    />
  `,
})
class SliderHostComponent {
  min = 0;
  max = 100;
  step = 1;
  value = 50;
  disabled = false;
  showValue = false;
}

describe('NeoSliderComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SliderHostComponent],
    }).compileComponents();
  });

  function getInput(
    fixture: ReturnType<typeof TestBed.createComponent<SliderHostComponent>>,
  ) {
    return fixture.nativeElement.querySelector('input') as HTMLInputElement;
  }

  it('renders a range input with the slider and border-shadow classes', () => {
    const fixture = TestBed.createComponent(SliderHostComponent);
    fixture.detectChanges();

    const input = getInput(fixture);

    expect(input).not.toBeNull();
    expect(input.type).toBe('range');
    expect(input.classList).toContain('neo-component');
    expect(input.classList).toContain('neo-border-shadow');
    expect(input.classList).toContain('neo-slider');
    expect(input.min).toBe('0');
    expect(input.max).toBe('100');
    expect(input.step).toBe('1');
  });

  it('sets the progress style from the value', () => {
    const fixture = TestBed.createComponent(SliderHostComponent);
    fixture.detectChanges();

    expect(getInput(fixture).style.getPropertyValue('--neo-slider-progress')).toBe('50%');

    fixture.componentInstance.value = 25;
    fixture.detectChanges();

    expect(getInput(fixture).style.getPropertyValue('--neo-slider-progress')).toBe('25%');
  });

  it('updates the value model on input', () => {
    const fixture = TestBed.createComponent(SliderHostComponent);
    fixture.detectChanges();

    const input = getInput(fixture);
    input.value = '75';
    input.dispatchEvent(new Event('input'));

    expect(fixture.componentInstance.value).toBe(75);
  });

  it('clamps the progress for values outside the range', () => {
    const fixture = TestBed.createComponent(SliderHostComponent);
    fixture.componentInstance.value = 150;
    fixture.detectChanges();

    expect(getInput(fixture).style.getPropertyValue('--neo-slider-progress')).toBe('100%');

    fixture.componentInstance.value = -10;
    fixture.detectChanges();

    expect(getInput(fixture).style.getPropertyValue('--neo-slider-progress')).toBe('0%');
  });

  it('forwards the disabled input to the native input', () => {
    const fixture = TestBed.createComponent(SliderHostComponent);
    fixture.componentInstance.disabled = true;
    fixture.detectChanges();

    expect(getInput(fixture).disabled).toBeTrue();
  });

  it('shows the value text only when showValue is true', () => {
    const fixture = TestBed.createComponent(SliderHostComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('output.neo-slider-value')).toBeNull();

    fixture.componentInstance.showValue = true;
    fixture.detectChanges();

    const output = fixture.nativeElement.querySelector('output.neo-slider-value');
    expect(output).not.toBeNull();
    expect(output.textContent.trim()).toBe('50');
  });
});
