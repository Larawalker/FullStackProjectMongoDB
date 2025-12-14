import { Component, OnInit } from '@angular/core';
import { TripDataService } from '../../services/trip-data';
import { Trip } from '../../models/trip';
import { Router } from '@angular/router';

import { NgForOf, NgIf } from '@angular/common';
import { DatePipe, CurrencyPipe } from '@angular/common';

import { TripCardComponent } from '../trip-card/trip-card';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  templateUrl: './trip-list.html',
  styleUrls: ['./trip-list.css'],
  imports: [
    NgForOf,
    NgIf,
    DatePipe,
    CurrencyPipe,
    TripCardComponent
  ]
})
export class TripListComponent implements OnInit {

  trips: Trip[] = [];

  constructor(
    private tripService: TripDataService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.tripService.getTrips().subscribe({
      next: (data) => this.trips = data,
      error: (err) => console.error('Failed to load trips:', err)
    });
  }

  addTrip(): void {
    this.router.navigate(['/trips/new']);
  }

  editTrip(id: string): void {
    this.router.navigate([`/trips/${id}/edit`]);
  }

  deleteTrip(id: string): void {
    if (!confirm('Are you sure you want to delete this trip?')) return;

    this.tripService.deleteTrip(id).subscribe({
      next: () => this.loadTrips(),
      error: (err) => console.error('Delete failed:', err)
    });
  }
}




