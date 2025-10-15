import { Component, OnInit } from '@angular/core';
import { Movie } from 'src/app/shared/interfaces';
import { MovieService } from 'src/app/services/move.service';

declare const bootstrap: any;

@Component({
  selector: 'app-movie-list',
  templateUrl: './movie-list.component.html',
  styleUrls: ['./movie-list.component.scss']
})
export class MovieListComponent implements OnInit {
  movies: Movie[] = [];
  searchMovie: string = '';
  selectedMovie!: Movie
  isLoading: boolean = false;
  filteredMovies: Movie[] = [];

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {
    this.isLoading = true;

    this.movieService.getMovies().subscribe(
      (data: Movie[]) => {
        this.movies = data;
        this.filteredMovies = data
        this.isLoading = false;
      },
      (err) => {
        console.log('Error loading movies:', err);
        this.movies = [];
        this.isLoading = false;
      }
    );

  }

  onSearch(term: string): void {
    this.searchMovie = term;
    this.filteredMoviesList();
  }

  filteredMoviesList(): void {
    if(!this.searchMovie) {
      this.filteredMovies = this.movies;
    } else {
      const t = this.searchMovie.toLowerCase().trim();
      this.filteredMovies = this.movies.filter(m => m.title.toLowerCase().includes(t))
    }
  }

  openMovieDetails(movie: Movie): void {
    this.selectedMovie = movie;
    const modalEl = document.getElementById('movieModal');
    const modal = new bootstrap.Modal(modalEl);
    modal.show();
  }
}
