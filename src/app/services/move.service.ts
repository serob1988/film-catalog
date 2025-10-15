import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError, map, Observable } from "rxjs";
import { Movie } from "../shared/interfaces";

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private readonly apiUrl = 'https://jsonfakery.com/movies/random/80';

  constructor(private http: HttpClient) {}

  getMovies(): Observable<Movie[]> {
    return this.http.get<any[]>(this.apiUrl)
      .pipe(
        map(movies => movies.map(m => ({
          id: m.movie_id,
          title: m.original_title,
          releaseDate: m.release_date,
          overview: m.overview,
          poster: m.poster_path,
          rating: m.vote_average
        }))),
        catchError(err => {
          console.error('Error fetching movies', err);
          throw err;
        })
      )
  }

}
