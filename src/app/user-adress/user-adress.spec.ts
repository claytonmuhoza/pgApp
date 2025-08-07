import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserAdress } from './user-adress';

describe('UserAdress', () => {
  let component: UserAdress;
  let fixture: ComponentFixture<UserAdress>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserAdress]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserAdress);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
