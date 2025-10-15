import { Component, Input } from '@angular/core';
import { Movie } from 'src/app/shared/interfaces';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html'
})
export class MovieCardComponent {
  @Input() movie!: Movie;
}
