import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LucideShieldCheck } from '@lucide/angular';

@Component({
  selector: 'app-public-layout',
  imports: [RouterOutlet, RouterLink, LucideShieldCheck],
  templateUrl: './public-layout.html',
})
export class PublicLayout {}
