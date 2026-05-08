import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { Movie } from '../models/movie.model';
import { SongService } from '../services/song.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NavbarComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  selectedIndustry = new FormControl<string | null>('');
  selectedYear = new FormControl<number | null>(null);

  movies: Movie[] = [];
  filteredMovies: Movie[] = [];

  constructor(
    private songService: SongService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.movies = this.songService.getMovies();
    this.filteredMovies = [...this.movies];

    this.selectedIndustry.valueChanges.subscribe(() => this.applyFilters());
    this.selectedYear.valueChanges.subscribe(() => this.applyFilters());
  }

  applyFilters(): void {
    const industry = this.selectedIndustry.value;
    const year = this.selectedYear.value;

    this.filteredMovies = this.movies.filter(movie => {
      const industryMatch = !industry || movie.industry === industry;
      const yearMatch = !year || movie.year == year;
      return industryMatch && yearMatch;
    });
  }

  openMovie(id: number): void {
    this.router.navigate(['/album', id]);
  }
}