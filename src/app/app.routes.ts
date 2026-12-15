import { Routes } from '@angular/router';
import { authGuard } from './core/auth/guards/auth.guard';
import { roleGuard } from './core/auth/guards/role.guard';


export const routes: Routes = [
    { path: '', redirectTo: '/products', pathMatch: 'full'},
    { path: 'login', loadComponent: () => import('./core/auth/login/login.component').then(m => m.Login)},
    { path: 'categories', loadComponent: () => import('./category/category-list/category-list.page').then(m => m.CategoryListPage), canActivate: [authGuard, roleGuard], data: { role: 'ADMIN' }},
    { path: 'authors', loadComponent: () => import('./author/author-list/author-list.page').then(m => m.AuthorListPage), canActivate: [authGuard, roleGuard], data: { role: 'ADMIN' }},
    { path: 'products', loadComponent: () => import('./product/product-list/product-list.page').then(m => m.ProductListPage), canActivate: [authGuard]},
    { path: 'clients', loadComponent: () => import('./client/client-list/client-list.page').then(m => m.ClientListPage), canActivate: [authGuard, roleGuard], data: { role: 'ADMIN' }},
    { path: 'loans', loadComponent: () => import('./loan/loan-list/loan-list.page').then(m => m.LoanListPage), canActivate: [authGuard, roleGuard], data: { role: 'ADMIN' }}
];

