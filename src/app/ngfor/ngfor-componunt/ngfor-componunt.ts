import { CommonModule, NgClass } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-ngfor-componunt',
  imports: [NgClass],
  templateUrl: './ngfor-componunt.html',
  styleUrl: './ngfor-componunt.css',
})
export class NgforComponunt {
  movies = ['The Shawshank Redemption','The Shawshank Redemption', 'The Godfather', 'The Dark Knight', 'Pulp Fiction', 'Forrest Gump'];
}
