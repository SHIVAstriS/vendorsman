import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-hostel-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hostel-details.html',
  styleUrl: './hostel-details.scss'
})
export class HostelDetails {}