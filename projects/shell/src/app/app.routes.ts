import { Routes } from '@angular/router';
import {FindingsModule} from "../../../findings/src/app/findings.module";

export const APP_ROUTES: Routes = [
    {
      path: '',
      redirectTo: '/dashboard',
      pathMatch: 'full'
    },

    {
      path: 'dashboard',
      loadChildren: () => import('dashboard/Module')
        .then(m => m.DashboardModule)
    },

    {
      path: 'assets',
      loadChildren: () => import('assets/Module')
        .then(m => m.AssetsModule)
    },

    {
      path: 'findings',
      loadChildren: () => import('findings/Module')
        .then(m => m.FindingsModule)
    },

    {
      path: 'users',
      loadChildren: () => import('users/Module')
        .then(m => m.UsersModule)
    },

    {
      path: 'settings',
      loadChildren: () => import('settings/Module')
        .then(m => m.SettingsModule)
    },
];

