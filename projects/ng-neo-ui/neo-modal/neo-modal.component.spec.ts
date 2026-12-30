import { Component } from '@angular/core';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NeoModalComponent } from './neo-modal.component';

@Component({
  standalone: true,
  imports: [NeoModalComponent],
  template: `
    <neo-modal
      [header]="header"
      [subheader]="subheader"
      [(open)]="open"
      [closeOnMask]="closeOnMask"
      [closeOnEscape]="closeOnEscape"
      [padding]="padding"
      [radius]="radius"
    >
      @if (headerSlot) {
        <span neoModalHeader>Custom header</span>
      }
      <p>Body text</p>
      <button neoModalFooter>Action</button>
    </neo-modal>
  `,
})
class ModalHostComponent {
  header = 'Title';
  subheader = 'Subtitle';
  headerSlot = false;
  open = true;
  closeOnMask = true;
  closeOnEscape = true;
  padding = 'md';
  radius = 'lg';
}

describe('NeoModalComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalHostComponent],
    }).compileComponents();
  });

  it('renders the dialog classes, header, body and footer when open', fakeAsync(() => {
    const fixture = TestBed.createComponent(ModalHostComponent);
    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    const modal = fixture.nativeElement.querySelector(
      'neo-modal',
    ) as HTMLElement;
    const dialog = modal.querySelector('.neo-modal-dialog') as HTMLElement;

    expect(getComputedStyle(modal).display).not.toBe('none');
    expect(dialog.classList).toContain('neo-component');
    expect(dialog.classList).toContain('neo-border-shadow');
    expect(dialog.getAttribute('role')).toBe('dialog');
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    expect(dialog.querySelector('h2')?.textContent).toBe('Title');
    expect(dialog.querySelector('.neo-modal-subheader')?.textContent).toBe(
      'Subtitle',
    );
    expect(dialog.querySelector('.neo-modal-body')?.textContent).toContain(
      'Body text',
    );
    expect(dialog.querySelector('.neo-modal-footer')?.textContent).toContain(
      'Action',
    );
    expect(modal.classList).toContain('neo-modal-open');
  }));

  it('removes the modal content from the DOM when open is false', () => {
    const fixture = TestBed.createComponent(ModalHostComponent);
    fixture.componentInstance.open = false;
    fixture.detectChanges();

    const modal = fixture.nativeElement.querySelector(
      'neo-modal',
    ) as HTMLElement;

    expect(getComputedStyle(modal).display).toBe('none');
    expect(modal.querySelector('.neo-modal-dialog')).toBeNull();
    expect(modal.querySelector('.neo-modal-mask')).toBeNull();
    expect(modal.textContent).not.toContain('Body text');
  });

  it('closes when the close button is clicked', fakeAsync(() => {
    const fixture = TestBed.createComponent(ModalHostComponent);
    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    const modal = fixture.nativeElement.querySelector(
      'neo-modal',
    ) as HTMLElement;
    const button = modal.querySelector(
      '.neo-modal-close',
    ) as HTMLButtonElement;

    expect(button.getAttribute('aria-label')).toBe('Close');
    expect(button.classList).toContain('neo-button');
    expect(button.classList).toContain('neo-button-icon');
    expect(button.querySelector('svg')).not.toBeNull();
    button.click();
    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    expect(fixture.componentInstance.open).toBeFalse();
    // The close animation runs first, then the modal is hidden.
    expect(modal.classList).toContain('neo-modal-closing');
    expect(getComputedStyle(modal).display).not.toBe('none');

    tick(300);
    fixture.detectChanges();
    fixture.detectChanges();

    expect(modal.classList).not.toContain('neo-modal-closing');
    expect(getComputedStyle(modal).display).toBe('none');
    expect(modal.querySelector('.neo-modal-dialog')).toBeNull();
    expect(modal.querySelector('.neo-modal-mask')).toBeNull();
  }));

  it('closes on mask click unless closeOnMask is false', fakeAsync(() => {
    const fixture = TestBed.createComponent(ModalHostComponent);
    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    const mask = fixture.nativeElement.querySelector(
      '.neo-modal-mask',
    ) as HTMLElement;
    mask.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.open).toBeFalse();

    fixture.componentInstance.open = true;
    fixture.componentInstance.closeOnMask = false;
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
    const maskAgain = fixture.nativeElement.querySelector(
      '.neo-modal-mask',
    ) as HTMLElement;
    maskAgain.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.open).toBeTrue();
  }));

  it('closes on Escape unless closeOnEscape is false', fakeAsync(() => {
    const fixture = TestBed.createComponent(ModalHostComponent);
    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(fixture.componentInstance.open).toBeFalse();

    fixture.componentInstance.open = true;
    fixture.componentInstance.closeOnEscape = false;
    fixture.detectChanges();
    tick();
    fixture.detectChanges();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(fixture.componentInstance.open).toBeTrue();
  }));

  it('sets padding and radius attributes on the dialog', fakeAsync(() => {
    const fixture = TestBed.createComponent(ModalHostComponent);
    fixture.componentInstance.padding = 'lg';
    fixture.componentInstance.radius = 'none';
    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    const dialog = fixture.nativeElement.querySelector(
      '.neo-modal-dialog',
    ) as HTMLElement;

    expect(dialog.getAttribute('data-padding')).toBe('lg');
    expect(dialog.getAttribute('data-radius')).toBe('none');
  }));

  it('locks body scroll while open and restores it when closed', fakeAsync(() => {
    document.body.style.overflow = 'auto';
    const fixture = TestBed.createComponent(ModalHostComponent);
    fixture.detectChanges();
    tick();

    expect(document.body.style.overflow).toBe('hidden');

    fixture.componentInstance.open = false;
    fixture.detectChanges();

    // Still locked while the close animation runs.
    expect(document.body.style.overflow).toBe('hidden');

    tick(300);
    fixture.detectChanges();

    expect(document.body.style.overflow).toBe('auto');
    document.body.style.overflow = '';
  }));

  it('keeps body scroll locked while another modal is still open', fakeAsync(() => {
    const first = TestBed.createComponent(ModalHostComponent);
    const second = TestBed.createComponent(ModalHostComponent);
    first.detectChanges();
    second.detectChanges();
    tick();

    expect(document.body.style.overflow).toBe('hidden');

    first.componentInstance.open = false;
    first.detectChanges();
    tick(300);
    first.detectChanges();
    expect(document.body.style.overflow).toBe('hidden');

    second.componentInstance.open = false;
    second.detectChanges();
    tick(300);
    second.detectChanges();
    expect(document.body.style.overflow).toBe('');
  }));

  it('renders projected neoModalHeader content in the header', fakeAsync(() => {
    const fixture = TestBed.createComponent(ModalHostComponent);
    fixture.componentInstance.header = '';
    fixture.componentInstance.subheader = '';
    fixture.componentInstance.headerSlot = true;
    fixture.detectChanges();
    tick();
    fixture.detectChanges();

    const dialog = fixture.nativeElement.querySelector(
      '.neo-modal-dialog',
    ) as HTMLElement;
    const header = dialog.querySelector('.neo-modal-header') as HTMLElement;

    expect(header.textContent).toContain('Custom header');
    expect(dialog.querySelector('.neo-modal-body')?.textContent).not.toContain(
      'Custom header',
    );
  }));
});
