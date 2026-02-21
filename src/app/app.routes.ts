import type { Routes } from '@angular/router';
import { App } from './app';
import { ResourcesPage } from './resources-page/resources-page';

export const routes: Routes = [
  { path: '', component: App },
  { path: 'resources', component: ResourcesPage },
];