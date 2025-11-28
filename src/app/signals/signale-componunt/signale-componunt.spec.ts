import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SignaleComponunt } from './signale-componunt';

describe('SignaleComponunt', () => {
  let component: SignaleComponunt;
  let fixture: ComponentFixture<SignaleComponunt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignaleComponunt]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SignaleComponunt);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
