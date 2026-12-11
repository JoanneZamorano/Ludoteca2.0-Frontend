import { Author } from "../../author/model/author";
import { Category } from "../../category/model/category";

export interface Product {
    id: number;
    title: string;
    age: number;
    category: Category;
    author: Author;
    image?: string;
    cantidad: number;
}
