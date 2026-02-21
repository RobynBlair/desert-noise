import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GoogleCalendar } from './google-calendar';

describe('GoogleCalendar', () => {
  let component: GoogleCalendar;
  let fixture: ComponentFixture<GoogleCalendar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoogleCalendar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GoogleCalendar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
