import { Component, Input } from '@angular/core';
import { Trip } from '../../models/trip';
import { NgIf, DatePipe, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-trip-card',
  standalone: true,
  templateUrl: './trip-card.html',
  styleUrls: ['./trip-card.css'],
  imports: [NgIf, DatePipe, CurrencyPipe]
})
export class TripCardComponent {
  @Input() trip!: Trip;
}
