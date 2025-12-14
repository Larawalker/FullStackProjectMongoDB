import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { TripEditComponent } from './trip-edit.component';
import { TripDataService } from '../../services/trip-data';
import { Trip } from '../../models/trip';
import { ActivatedRoute, Router } from '@angular/router';

describe('TripEditComponent', () => {
  let component: TripEditComponent;
  let fixture: ComponentFixture<TripEditComponent>;
  let tripServiceSpy: jasmine.SpyObj<TripDataService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const tripSpy = jasmine.createSpyObj('TripDataService', [
      'getTrip',
      'addTrip',
      'updateTrip'
    ]);

    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [TripEditComponent],
      providers: [
        { provide: TripDataService, useValue: tripSpy },
        {
          provide: ActivatedRoute,
          useValue: { snapshot: { params: { code: 'NY01' } } }
        },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TripEditComponent);
    component = fixture.componentInstance;

    tripServiceSpy = TestBed.inject(TripDataService) as jasmine.SpyObj<TripDataService>;
  });

  it('should load trip data when editing an existing trip', () => {
    const mockTrip: Trip = {
      _id: '1',
      code: 'NY01',
      name: 'New York Adventure',
      length: 5,
      resort: 'NY Resort',
      start: new Date(),
      perPerson: 1200
    };

    tripServiceSpy.getTrip.and.returnValue(of(mockTrip));

    component.ngOnInit();

    expect(tripServiceSpy.getTrip).toHaveBeenCalledWith('NY01');
    expect(component.trip.code).toBe('NY01');
    expect(component.isNew).toBeFalse();
  });

  it('should call updateTrip when saving an existing trip', () => {
    component.code = 'NY01';
    component.isNew = false;
    component.trip = {
      code: 'NY01',
      name: 'Updated Name',
      length: 6,
      resort: 'Updated Resort',
      start: new Date(),
      perPerson: 1400
    };

    tripServiceSpy.updateTrip.and.returnValue(of(component.trip));

    component.saveTrip();

    expect(tripServiceSpy.updateTrip).toHaveBeenCalledWith('NY01', component.trip);
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/trips']);
  });

  it('should call addTrip when creating a new trip', () => {
    component.isNew = true;
    component.code = 'new';
    component.trip = {
      code: 'CA01',
      name: 'California Escape',
      length: 4,
      resort: 'Ca Resort',
      start: new Date(),
      perPerson: 999
    };

    tripServiceSpy.addTrip.and.returnValue(of(component.trip));

    component.saveTrip();

    expect(tripServiceSpy.addTrip).toHaveBeenCalledWith(component.trip);
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/trips']);
  });

});
