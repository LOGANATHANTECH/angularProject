import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormdataComponunt } from './formdata-componunt';

describe('FormdataComponunt', () => {
  let component: FormdataComponunt;
  let fixture: ComponentFixture<FormdataComponunt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormdataComponunt]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormdataComponunt);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
