import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { MenuPageComponent } from './features/menu/menu-page/menu-page.component';
import { AdminMenuComponent } from './features/admin/admin-menu/admin-menu.component';
import { AdminUsersComponent } from './features/admin/admin-users/admin-users.component';
import { AdminOrdersComponent } from './features/admin/admin-orders/admin-orders.component';
import { ProfileComponent } from './features/user/profile/profile.component';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
	{ path: '', component: HomeComponent },
	{ path: 'login', component: LoginComponent },
	{ path: 'register', component: RegisterComponent },
	{ path: 'menu', component: MenuPageComponent },
	{
		path: 'profile',
		component: ProfileComponent,
		canActivate: [authGuard, roleGuard],
		data: { role: 'User' }
	},
	{
		path: 'admin/menu',
		component: AdminMenuComponent,
		canActivate: [authGuard, roleGuard],
		data: { role: 'Admin' }
	},
	{
		path: 'admin/users',
		component: AdminUsersComponent,
		canActivate: [authGuard, roleGuard],
		data: { role: 'Admin' }
	},
	{
		path: 'admin/orders',
		component: AdminOrdersComponent,
		canActivate: [authGuard, roleGuard],
		data: { role: 'Admin' }
	},
	{ path: '**', redirectTo: '' }
];
