import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  // Public Views
  {
    path: '',
    title: 'Home | Portfolio',
    loadComponent: () =>
      import('./features/public/home/home').then((m) => m.Home),
  },
  {
    path: 'projects',
    title: 'Projects | Portfolio',
    loadComponent: () =>
      import('./features/public/projects/projects').then((m) => m.Projects),
  },
  {
    path: 'projects/:slug',
    title: 'Case Study | Portfolio',
    loadComponent: () =>
      import('./features/public/project-detail/project-detail').then(
        (m) => m.ProjectDetail
      ),
  },
  {
    path: 'resume',
    title: 'Resume | Portfolio',
    loadComponent: () =>
      import('./features/public/resume/resume').then((m) => m.Resume),
  },
  {
    path: 'contact',
    title: 'Contact | Portfolio',
    loadComponent: () =>
      import('./features/public/contact/contact').then((m) => m.Contact),
  },

  {
    path: 'login',
    title: 'Login | Admin',
    loadComponent: () =>
      import('./features/public/login/login').then((m) => m.Login),
  },

  {
    path: 'contact',
    title: 'Contacto | Portfolio',
    loadComponent: () =>
      import('./features/public/contact/contact').then((m) => m.Contact),
  },

  // Admin Panel
  {
   path: 'admin',
    title: 'Admin Dashboard | Portfolio',
    canActivate: [authGuard], // <-- ¡Esta línea es la que bloquea el acceso!
    loadComponent: () =>
      import('./features/admin/dashboard/dashboard').then((m) => m.Dashboard),
    children: [
      {
        path: 'profile',
        title: 'Edit Profile & SEO | Admin',
        loadComponent: () =>
          import('./features/admin/profile-editor/profile-editor').then(
            (m) => m.ProfileEditor
          ),
      },
      {
        path: 'projects',
        title: 'Manage Projects | Admin',
        loadComponent: () =>
          import('./features/admin/project-manager/project-manager').then(
            (m) => m.ProjectManager
          ),
      },
      {
        path: 'theme',
        title: 'Design System Editor | Admin',
        loadComponent: () =>
          import('./features/admin/theme-editor/theme-editor').then(
            (m) => m.ThemeEditor
          ),
      },

      {
        path: 'resume',
        title: 'Editar CV | Admin',
        loadComponent: () =>
          import('./features/admin/resume-editor/resume-editor').then((m) => m.ResumeEditor),
      },
      
    ],
  },

  // Fallback (any unknown URL redirects to home)
  {
    path: '**',
    redirectTo: '',
  },
];