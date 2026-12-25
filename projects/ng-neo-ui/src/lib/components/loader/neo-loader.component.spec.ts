import { Component } from '@angular/core';
import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { NeoLoaderComponent } from './neo-loader.component';
import { NeoLoaderService } from '../../services/neo-loader.service';

@Component({
  standalone: true,
  imports: [NeoLoaderComponent],
  template: `<neo-loader />`,
})
class LoaderHostComponent {}

describe('NeoLoader', () => {
  let service: NeoLoaderService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoaderHostComponent],
      providers: [
        provideRouter([{ path: 'a', component: LoaderHostComponent }]),
      ],
    }).compileComponents();
    service = TestBed.inject(NeoLoaderService);
  });

  it('is hidden by default', () => {
    const fixture = TestBed.createComponent(LoaderHostComponent);
    fixture.detectChanges();

    expect(service.visible()).toBeFalse();
    expect(fixture.nativeElement.querySelector('.neo-loader-panel')).toBeNull();
  });

  it('shows and hides text', () => {
    const fixture = TestBed.createComponent(LoaderHostComponent);
    fixture.detectChanges();

    service.show({ text: 'Loading data...' });
    fixture.detectChanges();

    expect(service.visible()).toBeTrue();
    expect(
      fixture.nativeElement.querySelector('.neo-loader-text')?.textContent,
    ).toBe('Loading data...');

    service.hide();
    fixture.detectChanges();

    expect(service.visible()).toBeFalse();
    expect(fixture.nativeElement.querySelector('.neo-loader-panel')).toBeNull();
  });

  it('shows an image with text', () => {
    const fixture = TestBed.createComponent(LoaderHostComponent);
    fixture.detectChanges();

    service.show({ img: 'loader.svg', text: 'Please wait' });
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('.neo-loader-img')?.getAttribute('src'),
    ).toBe('loader.svg');
    expect(
      fixture.nativeElement.querySelector('.neo-loader-text')?.textContent,
    ).toBe('Please wait');
    expect(fixture.nativeElement.querySelector('.neo-loader-mask')).not.toBeNull();
  });

  it('updates text and image while visible', () => {
    const fixture = TestBed.createComponent(LoaderHostComponent);
    fixture.detectChanges();

    service.updateText('Ignored');
    service.updateImg('ignored.svg');
    expect(service.visible()).toBeFalse();

    service.show({ img: 'loader.svg', text: 'Loading...' });
    service.updateText('Almost done...');
    service.updateImg('loader-2.svg');
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('.neo-loader-text')?.textContent,
    ).toBe('Almost done...');
    expect(
      fixture.nativeElement.querySelector('.neo-loader-img')?.getAttribute('src'),
    ).toBe('loader-2.svg');
  });

  it('hides after the given seconds', fakeAsync(() => {
    const fixture = TestBed.createComponent(LoaderHostComponent);
    fixture.detectChanges();

    service.show({ text: 'Closing soon', seconds: 2 });
    fixture.detectChanges();
    expect(service.visible()).toBeTrue();

    tick(1999);
    expect(service.visible()).toBeTrue();

    tick(1);
    expect(service.visible()).toBeFalse();
  }));

  it('hides the route loader on navigation end', fakeAsync(() => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(LoaderHostComponent);
    fixture.detectChanges();

    service.enableRouteLoader({ text: 'Loading page...' });
    router.navigateByUrl('/a');
    tick();
    fixture.detectChanges();

    expect(service.visible()).toBeFalse();
    service.disableRouteLoader();
  }));

  it('keeps the route loader until navigation ends and seconds pass', fakeAsync(() => {
    const router = TestBed.inject(Router);
    const fixture = TestBed.createComponent(LoaderHostComponent);
    fixture.detectChanges();

    service.enableRouteLoader({
      text: 'Loading page...',
      img: 'loader.svg',
      seconds: 2,
    });
    router.navigateByUrl('/a');
    tick();
    fixture.detectChanges();

    expect(service.visible()).toBeTrue();
    expect(
      fixture.nativeElement.querySelector('.neo-loader-text')?.textContent,
    ).toBe('Loading page...');
    expect(
      fixture.nativeElement.querySelector('.neo-loader-img')?.getAttribute('src'),
    ).toBe('loader.svg');

    tick(1999);
    expect(service.visible()).toBeTrue();

    tick(1);
    fixture.detectChanges();
    expect(service.visible()).toBeFalse();
    service.disableRouteLoader();
  }));
});
