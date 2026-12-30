import { Routes } from '@angular/router';
import { PublicLayout } from './layout/public-layout/public-layout';
import { HomePage } from './features/public/home/home';
import { NotFoundPage } from './features/public/not-found/not-found';

export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      {
        path: '',
        component: HomePage,
      },
      {
        path: 'not-found',
        component: NotFoundPage,
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'not-found',
  },
];
