import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BloodRequestPage } from './blood-request.page';

describe('BloodRequestPage', () => {
  let component: BloodRequestPage;
  let fixture: ComponentFixture<BloodRequestPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(BloodRequestPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
