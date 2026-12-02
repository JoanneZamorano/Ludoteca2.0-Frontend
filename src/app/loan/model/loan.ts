import { Product } from "../../product/model/Product";
import { Client } from "../../client/model/client";

export interface Loan {
    id: number;
    product: Product;
    client: Client;
    startDate: string;
    endDate: string;
}