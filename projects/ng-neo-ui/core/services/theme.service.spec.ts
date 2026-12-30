import { TestBed } from '@angular/core/testing';
import { NeoThemeService } from './theme.service';

describe('NeoThemeService', () => {
  beforeEach(() => {
    localStorage.removeItem('neo-theme');
    document.documentElement.removeAttribute('data-neo-theme');
  });

  afterEach(() => {
    localStorage.removeItem('neo-theme');
    document.documentElement.removeAttribute('data-neo-theme');
  });

  it('uses a saved theme and applies it to the document', () => {
    localStorage.setItem('neo-theme', 'dark');

    const service = TestBed.inject(NeoThemeService);

    expect(service.theme()).toBe('dark');
    expect(document.documentElement.getAttribute('data-neo-theme')).toBe(
      'dark',
    );
  });

  it('toggles the theme and saves the choice', () => {
    const service = TestBed.inject(NeoThemeService);
    const expected = service.theme() === 'dark' ? 'light' : 'dark';

    service.toggle();

    expect(service.theme()).toBe(expected);
    expect(document.documentElement.getAttribute('data-neo-theme')).toBe(
      expected,
    );
    expect(localStorage.getItem('neo-theme')).toBe(expected);
  });
});
