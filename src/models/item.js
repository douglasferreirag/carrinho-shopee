class Item {
    constructor(name, price, quantity = 1) {
        if (!name) {
            throw new Error("Item must have a name.");
        }

        if (price <= 0) {
            throw new Error("Price must be greater than zero.");
        }

        if (quantity <= 0) {
            throw new Error("Quantity must be greater than zero.");
        }

        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    increase(quantity = 1) {
        this.quantity += quantity;
    }

    decrease(quantity = 1) {
        this.quantity -= quantity;
    }

    subtotal() {
        return this.price * this.quantity;
    }
}

export default Item;