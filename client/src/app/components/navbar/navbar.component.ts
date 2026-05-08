import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="navbar">
      <div class="nav-content">
        <img src="assets/download.jpg" class="logo" />
        <h2>A.R. RAHMAN PLAYLIST 🎧</h2>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: black;
      color: white;
      padding: 12px;
    }

    .nav-content {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 15px;
    }

    .logo {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      object-fit: cover;
    }

    h2 {
      margin: 0;
      font-size: 32px;
    }
  `]
})
export class NavbarComponent {}