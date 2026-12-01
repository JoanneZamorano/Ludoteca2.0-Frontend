import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Category } from './model/category';
import { environment } from '../../environments/environment';

import { CATEGORY_MOCK } from './model/mock-categories';

@Injectable({
providedIn: 'root'
})
export class CategoryService { 

    protected readonly http = inject(HttpClient);

        private baseUrl = `${environment.apiUrl}/category`;


    getCategories(): Observable<Category[]> {
      return this.http.get<Category[]>(this.baseUrl);
    }

    saveCategory(category: Category): Observable<Category> {
      const { id } = category;
      const url = id ? `${this.baseUrl}/${id}` : this.baseUrl;
      return this.http.put<Category>(url, category);
    }

    deleteCategory(idCategory : number): Observable<any> {
      return this.http.delete(`${this.baseUrl}/${idCategory}`)
    }
    
    


/** Para pruebas del front

  private categories: Category[] = [...CATEGORY_MOCK];


  getCategories(): Observable<Category[]> {
    return of(this.categories);
  }

  saveCategory(category: Category): Observable<Category> {

    if (category.id) {

      const index = this.categories.findIndex(
        c => c.id === category.id
      );

      if (index !== -1) {
        this.categories[index] = {
          ...category
        };
      }

      return of(category);
    }

    const newCategory: Category = {
      ...category,
      id: this.categories.length + 1
    };

    this.categories.push(newCategory);
    return of(newCategory);
  }


 */
}