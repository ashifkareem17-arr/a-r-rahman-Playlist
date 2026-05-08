import { Routes } from '@angular/router';
import { HomeComponent } from './components/Home/home.component';
import { AlbumDetailComponent } from './components/album-detail/album-detail.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'album/:id', component: AlbumDetailComponent },
  { path: '**', redirectTo: '' }
];