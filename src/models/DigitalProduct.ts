import { Product } from "./Product";

export class DigitalProduct extends Product {
    constructor(sku: string, name: string, price: number, public fileSize: number) {
        super(sku, name, price);
    }

//Getter
get formattedFileSize(): string{
    return `${this.fileSize} MB`;
}

//overriding digital products to pay 5% tax
override getPriceWithTax(): number {
    return this.price * 1.05;
}

//Overriding to add the file size to the base details
override displayDetails() {
    return `${super.displayDetails()}, File Size: ${this.formattedFileSize}`;
}
}
