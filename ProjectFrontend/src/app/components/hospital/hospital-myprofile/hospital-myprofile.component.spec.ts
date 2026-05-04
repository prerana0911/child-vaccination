import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalMyprofileComponent } from './hospital-myprofile.component';

describe('HospitalMyprofileComponent', () => {
  let component: HospitalMyprofileComponent;
  let fixture: ComponentFixture<HospitalMyprofileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HospitalMyprofileComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(HospitalMyprofileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
