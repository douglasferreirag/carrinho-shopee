class Cart {
    constructor() {
        this.items = [];
    }

    addItem(item) {
        const existingItem = this.items.find(i => i.name === item.name);

        if (existingItem) {
            existingItem.increase(item.quantity);
        } else {
            this.items.push(item);
        }
    }

    removeItem(name) {
        const index = this.items.findIndex(item => item.name === name);

        if (index === -1) {
            console.log("Item not found.");
            return;
        }

        if (this.items[index].quantity > 1) {
            this.items[index].decrease();
        } else {
            this.items.splice(index, 1);
        }
    }

    deleteItem(name) {
        this.items = this.items.filter(item => item.name !== name);
    }

    calculateTotal() {
        return this.items.reduce((total, item) => total + item.subtotal(), 0);
    }

    displayCart() {
        console.log("\n🛒 Shopee Cart:");

        if (this.items.length === 0) {
            console.log("Cart is empty.");
            return;
        }

        this.items.forEach((item, index) => {
            console.log(`
${index + 1}. ${item.name}
   Price: R$ ${item.price}
   Quantity: ${item.quantity}
   Subtotal: R$ ${item.subtotal()}
            `);
        });

        console.log("\nTotal: R$", this.calculateTotal());
    }
}

export default Cart;