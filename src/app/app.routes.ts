import { Routes } from '@angular/router';
import { Auth } from './pages/auth/auth';
import { Dashboard } from './pages/dashboard/dashboard';

export const routes: Routes = [
    // 1. Ruta pública: Login y Registro
    { path: 'auth', component: Auth },
    // 2. Ruta privada: Panel de tareas
    { path: 'dashboard', component: Dashboard },
    // 3. Ruta raíz (http://localhost:4200/): redirige automáticamente a /auth
    { path: '', redirectTo: 'auth', pathMatch: 'full' },
    // 4. Ruta comodín (404): cualquier URL inexistente redirige a /auth
    { path: '**', redirectTo: 'auth' }
];