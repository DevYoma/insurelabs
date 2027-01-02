import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LucideShieldCheck } from '@lucide/angular';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet, RouterLink, LucideShieldCheck],
  templateUrl: './public-layout.html',
})
export class PublicLayout {
  protected readonly auth = inject(AuthService);
}
