export class Product {
    constructor(id, name, quantity, minStock) {
        this.id = id;
        this.name = name;
        this.quantity = Number(quantity);
        this.minStock = Number(minStock);
    }

    isLowStock() {
        return this.quantity < this.minStock;
    }

    addStock(amount) {
        if (amount < 0) {
            throw new Error("Amount must be positive");
        }

        this.quantity += amount;
        return this.quantity;
    }

    withdrawStock(amount) {
        if (amount < 0) {
            throw new Error("Positive amount required");
        }

        if (this.quantity - amount < 0) {
            throw new Error("Insufficient stock");
        }

        this.quantity -= amount;
        return this.quantity;
    }
}