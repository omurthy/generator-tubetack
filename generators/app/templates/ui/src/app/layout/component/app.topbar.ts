import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LayoutService } from '../service/layout.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
    selector: 'app-topbar',
    standalone: true,
    imports: [RouterModule, CommonModule],
    template: `<div class="layout-topbar">
        <div class="layout-topbar-logo-container">
            <button class="layout-menu-button layout-topbar-action" (click)="layoutService.onMenuToggle()">
                <i class="pi pi-bars"></i>
            </button>
            <a class="layout-topbar-logo" routerLink="/dashboard">
                <i class="pi pi-play-circle" style="font-size:1.5rem; color:var(--primary-color)"></i>
                <span><%= projectTitle %></span>
            </a>
        </div>

        <div class="layout-topbar-actions">
            <button type="button" class="layout-topbar-action" (click)="toggleDarkMode()">
                <i [ngClass]="layoutService.isDarkTheme() ? 'pi pi-sun' : 'pi pi-moon'"></i>
            </button>

            <div class="topbar-user-wrapper">
                <button class="layout-topbar-action" (click)="menuOpen = !menuOpen">
                    <i class="pi pi-user"></i>
                </button>
                <div class="topbar-user-menu" [class.open]="menuOpen">
                    <div class="user-email">{{ authService.user()?.email }}</div>
                    <button (click)="logout()">
                        <i class="pi pi-sign-out"></i> Çıkış Yap
                    </button>
                </div>
            </div>
        </div>
    </div>`
})
export class AppTopbar {
    layoutService = inject(LayoutService);
    authService   = inject(AuthService);

    menuOpen = false;

    constructor() {
        document.addEventListener('click', (e: MouseEvent) => {
            const wrapper = document.querySelector('.topbar-user-wrapper');
            if (wrapper && !wrapper.contains(e.target as Node)) {
                this.menuOpen = false;
            }
        });
    }

    toggleDarkMode() {
        this.layoutService.layoutConfig.update(state => ({
            ...state,
            darkTheme: !state.darkTheme
        }));
    }

    logout() {
        this.authService.logout();
    }
}
