import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InpottestComponumt } from './inpottest-componumt';

describe('InpottestComponumt', () => {
  let component: InpottestComponumt;
  let fixture: ComponentFixture<InpottestComponumt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InpottestComponumt]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InpottestComponumt);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
