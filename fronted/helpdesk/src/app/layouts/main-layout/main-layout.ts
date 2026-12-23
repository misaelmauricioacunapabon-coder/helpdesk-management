import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Auth } from '../../core/services/auth';


@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet,RouterLink,RouterLinkActive],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {
  auth = inject(Auth);
  menuOpen = signal(false);
}
