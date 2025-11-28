import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirectiveTest } from './directive-test';

describe('DirectiveTest', () => {
  let component: DirectiveTest;
  let fixture: ComponentFixture<DirectiveTest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DirectiveTest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DirectiveTest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
