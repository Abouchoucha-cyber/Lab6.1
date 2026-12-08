import { Product } from "../models/Product";

export function calculateTax(product: Product): number {
    const totalPriceWithTax = product.getPriceWithTax();
    return Math.round((totalPriceWithTax - product.price) * 100) / 100;
}

