import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'dashboard',
    component: DashboardComponent,
    data: { title: 'Dashboard' }
  },
  {
    path: 'login',
    loadChildren: () => import('./authentication/login-page/login-page.module').then(m => m.LoginPageModule),
    data: { title: 'Login' }
  },
  {
    path: 'connector-definition',
    loadChildren: () => import('./connector-definition/connector-definition.module').then(m => m.ConnectorDefinitionModule),
    canActivate: [AuthGuard],
    data: { title: 'Connector Definition' }
  },
  {
    path: 'object-relation-definition',
    loadChildren: () => import('./object-relation-definition/object-relation-definition.module').then(m => m.ObjectRelationDefinitionModule),
    canActivate: [AuthGuard],
    data: { title: 'Field Definition' }
  },
  {
    path: 'field-relation-definition',
    loadChildren: () => import('./field-relation-definition/field-relation-definition.module').then(m => m.FieldRelationDefinitionModule),
    canActivate: [AuthGuard],
    data: { title: 'Relation Definition' }
  },
  {
    path: 'node-relation-definition',
    loadChildren: () => import('./node-relation-definition/node-relation-definition.module').then(m => m.NodeRelationDefinitionModule),
    canActivate: [AuthGuard],
    data: { title: 'Initialize Flow' }
  },

  {
    path: 'admin-panel',
    loadChildren: () => import('./admin-panel/admin-panel.module').then(m => m.AdminPanelModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'profile',
    loadChildren: () => import('./profile/profile.module').then(m => m.ProfileModule),
    canActivate: [AuthGuard],
    data: { title: 'Profile' }
  },
  {
    path: 'settings',
    loadChildren: () => import('./settings/settings.module').then(m => m.SettingsModule),
    canActivate: [AuthGuard],
    data: { title: 'Settings' }
  }
];
