import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideArrowLeft } from '@lucide/angular';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, LucideArrowLeft],
  templateUrl: './not-found.html',
})
export class NotFoundPage {}
