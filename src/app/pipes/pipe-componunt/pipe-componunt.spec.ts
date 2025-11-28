import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PipeComponunt } from './pipe-componunt';

describe('PipeComponunt', () => {
  let component: PipeComponunt;
  let fixture: ComponentFixture<PipeComponunt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PipeComponunt]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PipeComponunt);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
