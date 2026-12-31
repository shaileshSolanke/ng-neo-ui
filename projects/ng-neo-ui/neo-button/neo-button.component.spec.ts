import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NeoButtonComponent } from './neo-button.component';

@Component({
  standalone: true,
  imports: [NeoButtonComponent],
  template: `
    <button
      neoButton
      [label]="label"
      [loadingLabel]="loadingLabel"
      [loading]="loading"
      [icon]="icon"
    >
      {{ content }}
    </button>
  `,
})
class ButtonHostComponent {
  label = '';
  loadingLabel = '';
  content = 'Submit';
  loading = false;
  icon = false;
}

describe('NeoButtonComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ButtonHostComponent],
    }).compileComponents();
  });

  it('uses safe defaults and keeps projected text', () => {
    const fixture = TestBed.createComponent(ButtonHostComponent);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector(
      'button',
    ) as HTMLButtonElement;

    expect(button.getAttribute('type')).toBe('button');
    expect(button.getAttribute('data-variant')).toBe('outlined');
    expect(button.textContent).toContain('Submit');
    expect(button.classList).toContain('neo-component');
    expect(button.classList).toContain('neo-border-shadow');
    expect(button.classList).toContain('neo-button');
  });

  it('renders the label input', () => {
    const fixture = TestBed.createComponent(ButtonHostComponent);
    fixture.componentInstance.label = 'Save';
    fixture.componentInstance.content = '';
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector(
      'button',
    ) as HTMLButtonElement;
    const label = button.querySelector('.neo-button-label');

    expect(label?.textContent).toBe('Save');
  });

  it('marks the button as loading and disables it', () => {
    const fixture = TestBed.createComponent(ButtonHostComponent);
    fixture.componentInstance.loading = true;
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector(
      'button',
    ) as HTMLButtonElement;

    expect(button.disabled).toBeTrue();
    expect(button.classList.contains('neo-button-loading')).toBeTrue();
    expect(button.getAttribute('aria-busy')).toBe('true');
    expect(button.textContent).toContain('Submit');
  });

  it('replaces only the label with loadingLabel while loading', () => {
    const fixture = TestBed.createComponent(ButtonHostComponent);
    fixture.componentInstance.label = 'Submit';
    fixture.componentInstance.loadingLabel = 'Submitting...';
    fixture.componentInstance.loading = true;
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector(
      'button',
    ) as HTMLButtonElement;

    expect(
      button.querySelector('.neo-button-label')?.textContent,
    ).toBe('Submitting...');
    expect(button.textContent).toContain('Submit');
    expect(button.querySelector('.neo-button-content')?.textContent).toContain(
      'Submit',
    );
  });

  it('adds the icon class only when icon is set', () => {
    const fixture = TestBed.createComponent(ButtonHostComponent);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector(
      'button',
    ) as HTMLButtonElement;

    expect(button.classList.contains('neo-button-icon')).toBeFalse();

    fixture.componentInstance.icon = true;
    fixture.detectChanges();

    expect(button.classList.contains('neo-button-icon')).toBeTrue();
  });

  it('keeps the label when loadingLabel is set but loading is false', () => {
    const fixture = TestBed.createComponent(ButtonHostComponent);
    fixture.componentInstance.label = 'Submit';
    fixture.componentInstance.loadingLabel = 'Submitting...';
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector(
      'button',
    ) as HTMLButtonElement;

    expect(button.querySelector('.neo-button-label')?.textContent).toBe(
      'Submit',
    );
  });
});
