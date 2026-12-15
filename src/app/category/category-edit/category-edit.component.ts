import { Component, OnInit, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CategoryService } from '../category.service';
import { Category } from '../model/category';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

@Component({
    selector: 'app-category-edit',
    standalone: true,
    imports: [
        FormsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule
    ],
    templateUrl: './category-edit.component.html',
    styleUrl: './category-edit.component.scss'
})
export class CategoryEditComponent implements OnInit {

    protected readonly dialogRef = inject(MatDialogRef<CategoryEditComponent>);
    protected readonly data = inject(MAT_DIALOG_DATA) as { category: Category };
    protected readonly categoryService = inject(CategoryService);

    protected readonly id = signal<number | null>(null);
    protected readonly name = signal<string | null>(null);
    protected readonly subcategory = signal<string | null>(null);

    ngOnInit(): void {
        this.loadFormData(this.data.category ?? null);
    }

    loadFormData(initialData: Category | null): void {
        this.id.set(initialData?.id ?? null);
        this.name.set(initialData?.name ?? null);
        this.subcategory.set(initialData?.subcategory ?? null);
    }

    onSave() {

        const id = this.id();
        const name = this.name();
        const subcategory = this.subcategory();

        if (!name || !subcategory) {
            return;
        }

        const category = {
            id,
            name,
            subcategory
        } as Category;

        this.categoryService.saveCategory(category).subscribe(() => {
            this.dialogRef.close(true);
        });
    }

    onClose() {
        this.dialogRef.close();
    }
}