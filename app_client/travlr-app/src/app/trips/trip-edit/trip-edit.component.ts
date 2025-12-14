import { Component, OnInit } from '@angular/core';
import { TripDataService } from '../../services/trip-data';
import { Trip } from '../../models/trip';
import { ActivatedRoute, Router } from '@angular/router';
import { NgIf, NgForOf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-trip-edit',
  standalone: true,
  templateUrl: './trip-edit.html',
  styleUrls: ['./trip-edit.css'],
  imports: [
    NgIf,
    NgForOf,
    FormsModule
  ]
})
export class TripEditComponent implements OnInit {

  trip: Trip = new Trip();
  isNew: boolean = false;
  code!: string;

  constructor(
    private tripService: TripDataService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.code = this.route.snapshot.params['code'];

    if (this.code === 'new') {
      this.isNew = true;
    } else {
      this.tripService.getTrip(this.code).subscribe({
        next: (data) => this.trip = data,
        error: (err) => console.error('Failed to load trip:', err)
      });
    }
  }

  saveTrip(): void {
    if (this.isNew) {
      this.tripService.addTrip(this.trip).subscribe({
        next: () => this.router.navigate(['/trips']),
        error: (err) => console.error('Add failed:', err)
      });
    } else {
      this.tripService.updateTrip(this.code, this.trip).subscribe({
        next: () => this.router.navigate(['/trips']),
        error: (err) => console.error('Update failed:', err)
      });
    }
  }
}
