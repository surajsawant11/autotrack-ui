import { Routes } from '@angular/router';


export const routes: Routes = [

  // Authentication routes
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: '',
    loadComponent: () =>
      import('./layout/auth-layout/auth-layout')
        .then(m => m.AuthLayout),
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./features/authentication/login/login')
            .then(m => m.Login)
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./features/authentication/register/register')
            .then(m => m.RegisterComponent)
      }
    ]
  },

  // Admin routes
  {
    path: 'admin',
    loadComponent: () =>
      import('./layout/admin-layout/admin-layout')
        .then(m => m.AdminLayout),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard')
            .then(m => m.Dashboard)
      },
      {
        path: 'vehicles',
        loadComponent: () =>
          import('./features/vehicles/vehicle-list/vehicle-list')
            .then(m => m.VehicleList)
      },
      {
        path: 'expenses',
        loadComponent: () =>
          import('./features/expenses/expense-list/expense-list')
            .then(m => m.ExpenseList)
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./features/reports/reports')
            .then(m => m.Reports)
      }
    ]
  },

  // Customer routes
  {
    path: 'customer',
    loadComponent: () =>
      import('./layout/customer-layout/customer-layout')
        .then(m => m.CustomerLayout),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard')
            .then(m => m.Dashboard)
      },
      {
        path: 'vehicles',
        loadComponent: () =>
          import('./features/vehicles/vehicle-list/vehicle-list')
            .then(m => m.VehicleList)
      },
      {
        path: 'expenses',
        loadComponent: () =>
          import('./features/expenses/expense-list/expense-list')
            .then(m => m.ExpenseList)
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./features/reports/reports')
            .then(m => m.Reports)
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/profile/profile')
            .then(m => m.Profile)
      }
    ]
  },

  {
    path: '**',
    redirectTo: 'login'
  }
];

