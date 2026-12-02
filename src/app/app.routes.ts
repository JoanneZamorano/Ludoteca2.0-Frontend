import { Routes } from '@angular/router';


export const routes: Routes = [
    { path: '', redirectTo: '/products', pathMatch: 'full'},
    { path: 'categories', loadComponent: () => import('./category/category-list/category-list.page').then(m => m.CategoryListPage)},
    { path: 'authors', loadComponent: () => import('./author/author-list/author-list.page').then(m => m.AuthorListPage)},
    { path: 'products', loadComponent: () => import('./product/product-list/product-list.page').then(m => m.ProductListPage)},
    { path: 'clients', loadComponent: () => import('./client/client-list/client-list.page').then(m => m.ClientListPage)},
    { path: 'loans', loadComponent: () => import('./loan/loan-list/loan-list.page').then(m => m.LoanListPage)}
];

