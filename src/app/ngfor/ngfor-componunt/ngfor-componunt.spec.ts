import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgforComponunt } from './ngfor-componunt';

describe('NgforComponunt', () => {
  let component: NgforComponunt;
  let fixture: ComponentFixture<NgforComponunt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgforComponunt]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgforComponunt);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
