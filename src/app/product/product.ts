import { Injectable, inject }  from "@angular/core";
import { Observable } from "rxjs";
import { Product } from "./model/Product";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../environments/environment";


@Injectable({
providedIn: 'root',
})
export class ProductService {
    protected readonly http = inject(HttpClient);

        private baseUrl = `${environment.apiUrl}/product`;


    getProducts(title?: string, categoryId?: number): Observable<Product[]> {
        return this.http.get<Product[]>(this.composeFindUrl(title, categoryId));
    }

    saveProduct(product: Product): Observable<void> {
        const { id } = product;
        const url = id ? `${this.baseUrl}/${id}` : this.baseUrl;

        return this.http.put<void>(url, product);
    }

    private composeFindUrl(title?: string, categoryId?: number): string {
        const params = new URLSearchParams();
        if (title) {
          params.set('title', title);
        }  
        if (categoryId) {
            params.set('idCategory', categoryId.toString());
        }
        const queryString = params.toString();
        return queryString ? `${this.baseUrl}?${queryString}` : this.baseUrl;
    }
}
