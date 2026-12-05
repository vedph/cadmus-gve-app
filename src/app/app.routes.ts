import { Routes } from '@angular/router';

import { jwtGuard, jwtAdminGuard } from '@myrmidon/auth-jwt-login';
import { editorGuard } from '@myrmidon/cadmus-api';
import { pendingChangesGuard } from '@myrmidon/cadmus-core';

import { HomeComponent } from './home/home.component';
import { EditFrameStatsPageComponent } from './edit-frame-stats-page/edit-frame-stats-page.component';
import { LoginPageComponent } from './login-page/login-page.component';
import { ManageUsersPageComponent } from './manage-users-page/manage-users-page.component';
import { RegisterUserPageComponent } from './register-user-page/register-user-page.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { HintEditorPageComponent } from './hint-editor-page/hint-editor-page.component';

export const routes: Routes = [
  // local home
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  // local auth
  { path: 'login', component: LoginPageComponent },
  {
    path: 'reset-password',
    component: ResetPasswordComponent,
  },
  {
    path: 'register-user',
    component: RegisterUserPageComponent,
    canActivate: [jwtAdminGuard],
  },
  {
    path: 'manage-users',
    component: ManageUsersPageComponent,
    canActivate: [jwtAdminGuard],
  },
  {
    path: 'stats',
    component: EditFrameStatsPageComponent,
    canActivate: [jwtGuard],
  },
  {
    path: 'hints',
    component: HintEditorPageComponent,
    canActivate: [jwtAdminGuard],
  },
  // cadmus - items
  {
    path: 'items/:id',
    loadComponent: () =>
      import('@myrmidon/cadmus-item-editor').then(
        (module) => module.ItemEditorComponent,
      ),
    canActivate: [jwtGuard],
    canDeactivate: [pendingChangesGuard],
  },
  {
    path: 'items',
    loadComponent: () =>
      import('@myrmidon/cadmus-item-list').then(
        (module) => module.ItemListComponent,
      ),
    canActivate: [jwtGuard],
  },
  {
    path: 'search',
    loadComponent: () =>
      import('@myrmidon/cadmus-item-search').then(
        (module) => module.ItemSearchComponent,
      ),
    canActivate: [jwtGuard],
  },
  {
    path: 'items/:id/history',
    loadComponent: () =>
      import('@myrmidon/cadmus-ui-history').then(
        (module) => module.ItemHistoryPageComponent,
      ),
    canActivate: [jwtGuard],
  },
  // cadmus - thesauri
  {
    path: 'thesauri/:id',
    loadComponent: () =>
      import('@myrmidon/cadmus-thesaurus-editor').then(
        (module) => module.ThesaurusEditorFeatureComponent,
      ),
    canActivate: [editorGuard],
  },
  {
    path: 'thesauri',
    loadComponent: () =>
      import('@myrmidon/cadmus-thesaurus-list').then(
        (module) => module.ThesaurusListComponent,
      ),
    canActivate: [editorGuard],
  },
  // cadmus - parts
  {
    path: 'items/:iid/general',
    loadChildren: () =>
      Promise.all([
        import('@myrmidon/cadmus-part-general-pg'),
        import('@myrmidon/cadmus-ui-history'),
      ]).then(([module, history]) =>
        history.withHistoryRoutes(module.CADMUS_PART_GENERAL_PG_ROUTES),
      ),
    canActivate: [jwtGuard],
  },
  {
    path: 'items/:iid/philology',
    loadChildren: () =>
      Promise.all([
        import('@myrmidon/cadmus-part-philology-pg'),
        import('@myrmidon/cadmus-ui-history'),
      ]).then(([module, history]) =>
        history.withHistoryRoutes(module.CADMUS_PART_PHILOLOGY_PG_ROUTES),
      ),
    canActivate: [jwtGuard],
  },
  {
    path: 'items/:iid/gve',
    loadChildren: () =>
      Promise.all([
        import('@myrmidon/cadmus-part-gve-pg'),
        import('@myrmidon/cadmus-ui-history'),
      ]).then(([module, history]) =>
        history.withHistoryRoutes(module.CADMUS_PART_GVE_PG_ROUTES),
      ),
    canActivate: [jwtGuard],
  },
  // cadmus - graph
  {
    path: 'graph',
    loadComponent: () =>
      import('@myrmidon/cadmus-graph-pg-ex').then(
        (module) => module.GraphEditorExFeatureComponent,
      ),
    canActivate: [jwtGuard],
  },
  // cadmus - preview
  {
    path: 'preview',
    loadChildren: () =>
      import('@myrmidon/cadmus-preview-pg').then(
        (module) => module.CADMUS_PART_PREVIEW_PG_ROUTES,
      ),
    canActivate: [jwtGuard],
  },
  // cadmus - flags
  {
    path: 'flags',
    loadComponent: () =>
      import('@myrmidon/cadmus-flags-pg').then(
        (module) => module.FlagsEditorFeatureComponent,
      ),
    canActivate: [jwtGuard],
  },
  // cadmus - profile import
  {
    path: 'profile/import',
    loadChildren: () =>
      import('@myrmidon/cadmus-profile-import').then(
        (module) => module.CADMUS_PROFILE_IMPORT_ROUTES,
      ),
    canActivate: [jwtAdminGuard],
  },
  // cadmus - profile editor
  {
    path: 'profile',
    loadChildren: () =>
      import('@myrmidon/cadmus-profile-editor').then(
        (module) => module.CADMUS_PROFILE_EDIT_ROUTES,
      ),
    canActivate: [jwtAdminGuard],
  },
  // cadmus - profile view
  {
    path: 'facets/graph',
    loadComponent: () =>
      import('./facet-graph-page/facet-graph-page.component').then(
        (module) => module.FacetGraphPageComponent,
      ),
    canActivate: [jwtGuard],
  },
  // cadmus - codicology
  {
    path: 'items/:iid/codicology',
    loadChildren: () =>
      import('@myrmidon/cadmus-part-codicology-pg').then(
        (module) => module.CADMUS_PART_CODICOLOGY_PG_ROUTES,
      ),
    canActivate: [jwtGuard],
  },
  // ndp parts
  {
    path: 'items/:iid/ndp',
    loadChildren: () =>
      import('@myrmidon/cadmus-part-ndp-pg').then(
        (module) => module.CADMUS_PART_NDP_PG_ROUTES,
      ),
    canActivate: [jwtGuard],
  },
  // fallback
  { path: '**', component: HomeComponent },
];
