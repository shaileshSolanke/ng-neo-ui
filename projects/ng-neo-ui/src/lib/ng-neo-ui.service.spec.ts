import { TestBed } from '@angular/core/testing';

import { NgNeoUiService } from './ng-neo-ui.service';

describe('NgNeoUiService', () => {
  let service: NgNeoUiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NgNeoUiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
