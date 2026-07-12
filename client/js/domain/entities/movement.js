export class Movement {
    constructor(
        id,
        productId,
        productName,
        type,
        quantity,
        timestamp,
        note = ""
    ) {
        this.id = id;
        this.productId = productId;
        this.productName = productName;
        this.type = type;
        this.quantity = Number(quantity);
        this.timestamp = timestamp || new Date().toISOString();
        this.note = note;
    }
}