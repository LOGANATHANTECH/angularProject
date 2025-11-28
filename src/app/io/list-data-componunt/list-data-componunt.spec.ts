import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListDataComponunt } from './list-data-componunt';

describe('ListDataComponunt', () => {
  let component: ListDataComponunt;
  let fixture: ComponentFixture<ListDataComponunt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListDataComponunt]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListDataComponunt);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
