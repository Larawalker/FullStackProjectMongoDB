import { Component, OnInit } from '@angular/core';
import { Trip } from '../../models/trip';
import { TripDataService } from '../../services/trip-data';
import { ActivatedRoute, Router } from '@angular/router';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-trip-edit',
  standalone: true,
  templateUrl: './trip-edit.html',
  styleUrls: ['./trip-edit.css'],
  imports: [NgIf, FormsModule]
})
export class TripEdit implements OnInit {

  trip: Trip = {
    code: '',
    name: '',
    length: 0,
    start: new Date(),
    resort: '',
    perPerson: 0,
    image: '',
    description: ''
  };

  isNew = true;

  constructor(
    private tripService: TripDataService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');

    // NEW trip
    if (!id) {
      this.isNew = true;
      return;
    }

    // EDIT existing
    this.isNew = false;
    this.tripService.getTrip(id).subscribe({
      next: (t) => this.trip = t,
      error: (err) => console.error('Failed to load trip:', err)
    });
  }

  saveTrip(): void {
    if (this.isNew) {
      this.tripService.addTrip(this.trip).subscribe({
        next: () => this.router.navigate(['/trips']),
        error: (err) => console.error('Add failed:', err)
      });
    } else {
      this.tripService.updateTrip(this.trip._id!, this.trip).subscribe({
        next: () => this.router.navigate(['/trips']),
        error: (err) => console.error('Update failed:', err)
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/trips']);
  }
}

