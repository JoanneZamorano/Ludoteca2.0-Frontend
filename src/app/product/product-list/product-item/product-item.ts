import { Component, input } from '@angular/core';
import { Product } from '../../model/Product';
import {MatCardModule} from '@angular/material/card';

@Component({
    selector: 'app-product-item',
    standalone: true,
    imports: [MatCardModule],
    templateUrl: './product-item.html',
    styleUrl: './product-item.scss'
})
export class ProductItemComponent {
    protected readonly product = input.required<Product>();
}
