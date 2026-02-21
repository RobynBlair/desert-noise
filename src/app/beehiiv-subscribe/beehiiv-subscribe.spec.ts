import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeehiivSubscribe } from './beehiiv-subscribe';

describe('BeehiivSubscribe', () => {
  let component: BeehiivSubscribe;
  let fixture: ComponentFixture<BeehiivSubscribe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BeehiivSubscribe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeehiivSubscribe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
