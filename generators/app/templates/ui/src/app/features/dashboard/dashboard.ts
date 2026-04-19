import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ButtonModule, CardModule],
  template: `
    <div class="p-4">
      <p-card>
        <h2>Hoşgeldin, {{ authService.user()?.name || authService.user()?.email }}</h2>
        <p-button label="Çıkış Yap" icon="pi pi-sign-out" severity="secondary" (onClick)="logout()" />
      </p-card>
    </div>
  `,
})
export class DashboardComponent {
  constructor(public authService: AuthService, private router: Router) {}

  logout() {
    this.authService.logout();
  }
}
