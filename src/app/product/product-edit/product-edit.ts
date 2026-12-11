import { Component, inject, OnInit, signal } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { ProductService } from '../product';
import { Product } from '../model/Product';
import { AuthorService } from '../../author/author.service';
import { Author } from '../../author/model/author';
import { CategoryService } from '../../category/category.service';
import { Category } from '../../category/model/category';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {MatIconModule} from '@angular/material/icon'
//import { validateFields } from '../../core/helpers/validateFields';

@Component({
    selector: 'app-product-edit',
    standalone: true,
    imports: [MatIconModule, FormsModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSelectModule ],
    templateUrl: './product-edit.html',
    styleUrl: './product-edit.scss'
})
export class ProductEditComponent implements OnInit {
    protected readonly id = signal<number | null>(null);
    protected readonly title = signal<string | null>(null);
    protected readonly age = signal<number | null>(null);
    protected readonly categoryId = signal<number | null>(null);
    protected readonly authorId = signal<number | null>(null);
    protected readonly categories = signal<Category[]>([]);
    protected readonly authors = signal<Author[]>([]);
    protected readonly cantidad = signal<number | null>(null);

    protected readonly dialogRef = inject(MatDialogRef<ProductEditComponent>);
    protected readonly data = inject(MAT_DIALOG_DATA);
    protected readonly productService = inject(ProductService);
    protected readonly categoryService = inject(CategoryService);
    protected readonly authorService = inject(AuthorService);

    ngOnInit(): void {
        this.loadFormData(this.data.product ?? null);
    }

    loadFormData(initialData: Product | null): void {
        this.id.set(initialData?.id ?? null);
        this.title.set(initialData?.title ?? null);
        this.age.set(initialData?.age ?? null);

        this.categoryService.getCategories().subscribe((cats) => {
            this.categories.set(cats);
            this.categoryId.set(initialData?.category?.id ?? null);
        });

        this.authorService.getAllAuthors().subscribe((auts) => {
            this.authors.set(auts);
            this.authorId.set(initialData?.author?.id ?? null);
        });

        this.cantidad.set(initialData?.cantidad ?? 1);
    }

    onSave() {
        const id = this.id();
        const title = this.title(); 
        const age = this.age(); 
        const categoryId = this.categoryId(); 
        const authorId = this.authorId(); 
        const cantidad = this.cantidad();

        const requiredFields = ["title", "age", "categoryId", "authorId", "cantidad"] as const
        const data = { title, age, categoryId, authorId, cantidad }

        /*if (!validateFields(data, requiredFields)) {
            return;
        }*/

        const product = {
            id,
            title,
            age,
            category: this.categories().find(c => c.id === categoryId) ?? null,
            author: this.authors().find(a => a.id === authorId) ?? null,
            cantidad,
        } as Product;
        this.productService.saveProduct(product).subscribe(() => {
            this.dialogRef.close(true);
        });
    }

    onClose() {
        this.dialogRef.close();
    }
}
