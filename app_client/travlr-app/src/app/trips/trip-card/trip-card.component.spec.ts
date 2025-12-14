import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TripCardComponent } from './trip-card.component';
import { Trip } from '../../models/trip';
import { DatePipe, CurrencyPipe } from '@angular/common';

describe('TripCardComponent', () => {
  let component: TripCardComponent;
  let fixture: ComponentFixture<TripCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        TripCardComponent,
        DatePipe,
        CurrencyPipe
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TripCardComponent);
    component = fixture.componentInstance;
  });

  it('should display trip information', () => {
    const mockTrip: Trip = {
      _id: '1',
      code: 'NY01',
      name: 'New York Adventure',
      length: 4,
      resort: 'NY Resort',
      start: new Date('2025-01-01'),
      perPerson: 1500
    };

    component.trip = mockTrip;

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.textContent).toContain('New York Adventure');
    expect(compiled.textContent).toContain('NY01');
    expect(compiled.textContent).toContain('NY Resort');
    expect(compiled.textContent).toContain('4 days');
  });
});
