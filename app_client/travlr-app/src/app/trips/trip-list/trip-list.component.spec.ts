import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { TripListComponent } from './trip-list.component';
import { TripDataService } from '../../services/trip-data';
import { Trip } from '../../models/trip';
import { Router } from '@angular/router';

describe('TripListComponent', () => {
  let component: TripListComponent;
  let fixture: ComponentFixture<TripListComponent>;
  let tripServiceSpy: jasmine.SpyObj<TripDataService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('TripDataService', [
      'getTrips',
      'deleteTrip'
    ]);

    await TestBed.configureTestingModule({
      imports: [TripListComponent],          // Standalone component
      providers: [
        { provide: TripDataService, useValue: spy },
        { provide: Router, useValue: { navigate: jasmine.createSpy('navigate') }}
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TripListComponent);
    component = fixture.componentInstance;
    tripServiceSpy = TestBed.inject(TripDataService) as jasmine.SpyObj<TripDataService>;
  });

  it('should load trips on init', () => {
    const mockTrips: Trip[] = [
      {
        _id: '1',
        code: 'NY01',
        name: 'New York Adventure',
        length: 5,
        start: new Date(),
        resort: 'NY Resort',
        perPerson: 1000
      }
    ];

    tripServiceSpy.getTrips.and.returnValue(of(mockTrips));

    component.ngOnInit();

    expect(component.trips.length).toBe(1);
    expect(component.trips[0].code).toBe('NY01');
  });

  it('should delete a trip and reload list', () => {
    tripServiceSpy.deleteTrip.and.returnValue(of(null));
    spyOn(component, 'loadTrips');

    component.deleteTrip('1');

    expect(tripServiceSpy.deleteTrip).toHaveBeenCalledWith('1');
    expect(component.loadTrips).toHaveBeenCalled();
  });
});
