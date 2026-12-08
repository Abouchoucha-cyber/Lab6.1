import { Product } from "./Product";

export class PhysicalProduct extends Product {
    constructor(sku: string, name: string, price: number, public weight: number) {
        super(sku, name, price);
    }


//Getter
get formattedWeight(): string{
    return `${this.weight} kg`;
}

//overriding physcial products to pay 10% tax
override getPriceWithTax(): number {
    return this.price * 1.1;
}

//Overriding to add the weight to the base details
override displayDetails() {
    return `${super.displayDetails()}, Weight: ${this.formattedWeight}`;
}


}
