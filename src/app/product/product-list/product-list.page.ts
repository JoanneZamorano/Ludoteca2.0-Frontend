import { Component, OnInit, inject, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ProductEditComponent } from '../product-edit/product-edit';
import { ProductService } from '../product';
import { Product } from '../model/Product';
import { CategoryService } from '../../category/category.service';
import { Category } from '../../category/model/category';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ProductItemComponent } from './product-item/product-item';

@Component({
    selector: 'app-product-list',
    standalone: true,
    imports: [
        MatButtonModule,
        MatIconModule,
        MatTableModule,
        CommonModule,
        FormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatSelectModule,
        ProductItemComponent
    ],
    templateUrl: './product-list.page.html',
    styleUrl: './product-list.page.scss',
})
export class ProductListPage implements OnInit {
    protected readonly categories = signal<Category[]>([]);
    protected readonly uniqueCategories = signal<Category[]>([]);
    protected readonly products = signal<Product[]>([]);
    protected readonly filterCategory = signal<Category | null>(null);
    protected readonly filterTitle = signal<string>('');

    protected readonly productService = inject(ProductService);
    protected readonly categoryService = inject(CategoryService);
    protected readonly dialog = inject(MatDialog);

    ngOnInit(): void {
        this.productService.getProducts().subscribe((products) => this.products.set(products));

        this.categoryService.getCategories().subscribe((categories) => {
            const unique = categories.filter(
                (category, index, self) =>
                    index === self.findIndex(c => c.name === category.name)
            );

            this.uniqueCategories.set(unique);
        });;
    }

    onCleanFilter(): void {
        this.filterTitle.set('');
        this.filterCategory.set(null);
        this.onSearch();
    }

    onSearch(): void {
        const title = this.filterTitle();
        const categoryId =
            this.filterCategory() != null ? this.filterCategory().id : null;

        this.productService
            .getProducts(title, categoryId)
            .subscribe((products) => this.products.set(products));
    }

    createProduct() {
        const dialogRef = this.dialog.open(ProductEditComponent, {
            data: {},
        });

        dialogRef.afterClosed().subscribe((result) => {
            if(!result) return;
            this.onSearch();
        });
    }

    editProduct(product: Product) {
        const dialogRef = this.dialog.open(ProductEditComponent, {
            data: { product: product },
        });

        dialogRef.afterClosed().subscribe((result) => {
            if(!result) return;
            this.onSearch();
        });
    }
}