import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgNeoUiComponent } from './ng-neo-ui.component';

describe('NgNeoUiComponent', () => {
  let component: NgNeoUiComponent;
  let fixture: ComponentFixture<NgNeoUiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgNeoUiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgNeoUiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
