import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Data } from './data';
import { ManutdData } from '../manutd-data';

describe('Data', () => {
  let component: Data;
  let fixture: ComponentFixture<Data>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Data],
      providers: [{
        provide: ManutdData,
        useValue: {
          getStaff: async () => [],
          getPlayers: async () => [],
        },
      }],
    }).compileComponents();

    fixture = TestBed.createComponent(Data);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
