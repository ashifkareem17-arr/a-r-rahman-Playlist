import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { SongService } from '../services/song.service';
import { Movie } from '../models/movie.model';
import { Song } from '../models/song.model';

@Component({
  selector: 'app-album-detail',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './album-detail.component.html',
  styleUrls: ['./album-detail.component.css']
})
export class AlbumDetailComponent implements OnInit {

  movie: Movie | undefined;
  songs: Song[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private songService: SongService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.movie = this.songService.getMovieById(id);
    this.songs = this.songService.getSongsByMovie(id);
  }

  goBack(): void {
    this.router.navigate(['/']);
  }
}