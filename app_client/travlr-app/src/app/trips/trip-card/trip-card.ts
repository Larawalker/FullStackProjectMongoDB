import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Trip } from '../../models/trip';
import { NgIf } from '@angular/common';
import { DatePipe, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  templateUrl: './trip-card.html',
  styleUrls: ['./trip-card.css'],
  imports: [NgIf, DatePipe, CurrencyPipe]
})
export class TripCardComponent {

  @Input() trip!: Trip;

  @Output() edit = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();

  editTrip(): void {
    this.edit.emit(this.trip._id);
  }

  deleteTrip(): void {
    this.delete.emit(this.trip._id);
  }
}

