import { Component } from '@angular/core';

@Component({
    standalone: true,
    selector: 'app-footer',
    template: `<div class="layout-footer">
        <span>&copy; 2026 <strong><%= projectTitle %></strong>. Tüm hakları saklıdır.</span>
    </div>`
})
export class AppFooter {}
