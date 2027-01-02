import { Routes } from '@angular/router';
import { PublicLayout } from './layout/public-layout/public-layout';
import { HomePage } from './features/public/home/home';
import { NotFoundPage } from './features/public/not-found/not-found';
import { LoginPage } from './features/authentication/login/login';
import { RegisterPage } from './features/authentication/register/register';
import { ForgotPasswordPage } from './features/authentication/forgot-password/forgot-password';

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
        path: 'login',
        component: LoginPage,
      },
      {
        path: 'register',
        component: RegisterPage,
      },
      {
        path: 'forgot-password',
        component: ForgotPasswordPage,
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
