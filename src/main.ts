import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";
import { calculateTax } from "./utils/taxCalculator";
import { Product } from "./models/Product";


const products: Product[] = [
    new PhysicalProduct("SKU123", "Laptop", 1000, 2.5),
    new DigitalProduct("SKU456", "E-book", 20, 5),
    new PhysicalProduct("SKU789", "Smartphone", 800, 0.3),
    new DigitalProduct("SKU101", "Music Album", 15, 100)
];


for (const product of products) {
    console.log(product.displayDetails());
    console.log("Tax: $" + calculateTax(product));
    console.log("--------------------");
}