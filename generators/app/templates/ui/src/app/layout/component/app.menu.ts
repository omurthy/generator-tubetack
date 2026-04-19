import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from './app.menuitem';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `<ul class="layout-menu">
        @for (item of model; track item.label) {
            @if (!item.separator) {
                <li app-menuitem [item]="item" [root]="true"></li>
            } @else {
                <li class="menu-separator"></li>
            }
        }
    </ul>`,
})
export class AppMenu {
    model: MenuItem[] = [];

    ngOnInit() {
        this.model = [
            {
                label: 'Ana Menü',
                items: [
                    { label: 'Dashboard',     icon: 'pi pi-fw pi-home',      routerLink: ['/dashboard'] },
                ]
            },
            {
                label: 'İçerikler',
                items: [
                    { label: 'Videolar',      icon: 'pi pi-fw pi-video',     routerLink: ['/videos'] },
                    { label: 'Kanallar',      icon: 'pi pi-fw pi-youtube',   routerLink: ['/channels'] },
                    { label: 'Listeler',      icon: 'pi pi-fw pi-list',      routerLink: ['/playlists'] },
                ]
            },
            {
                label: 'Analitik',
                items: [
                    { label: 'İstatistikler', icon: 'pi pi-fw pi-chart-bar', routerLink: ['/stats'] },
                ]
            },
            {
                label: 'Ayarlar',
                items: [
                    { label: 'Profil',        icon: 'pi pi-fw pi-user',      routerLink: ['/profile'] },
                    { label: 'Ayarlar',       icon: 'pi pi-fw pi-cog',       routerLink: ['/settings'] },
                ]
            },
        ];
    }
}
