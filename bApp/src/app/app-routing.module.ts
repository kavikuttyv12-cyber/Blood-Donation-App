import { NgModule } from '@angular/core';
 import { PreloadAllModules, RouterModule, Routes } from '@angular/router'; 
 const routes: Routes = [ 
  { path: 'home', 
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  }, 
  { 
    path: '', 
    redirectTo: 'splash', 
    pathMatch: 'full'
  },
  { path: 'splash', 
    loadChildren: () => import('./splash/splash.module').then( m => m.SplashPageModule)
  },
  { path: 'login', 
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule)
  }, 
  { path: 'register', 
    loadChildren: () => import('./register/register.module').then( m => m.RegisterPageModule) 
  },
   {
    path: 'donors',
    loadChildren: () => import('./donors/donors.module').then(m => m.DonorsPageModule)
  },
  {
    path: 'patients',
    loadChildren: () => import('./patients/patients.module').then(m => m.PatientsPageModule)
  },
  {
    path: 'blood-request',
    loadChildren: () => import('./blood-request/blood-request.module').then( m => m.BloodRequestPageModule)
  },
]; 
@NgModule({ 
  imports: [ RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }) 
  ], 
  exports: [RouterModule] 
}) 
export class AppRoutingModule { }
