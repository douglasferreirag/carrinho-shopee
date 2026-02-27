import Item from "./models/item.js";
import Cart from "./services/cart.js";

console.log("Welcome to your Shopee Cart!");

const cart = new Cart();

const item1 = new Item("Hotwheels Ferrari", 20.99, 1);
const item2 = new Item("Hotwheels Lamborghini", 39.99, 3);

cart.addItem(item1);
cart.addItem(item2);

// Testando aumento automático de quantidade
cart.addItem(new Item("Hotwheels Ferrari", 20.99, 2));

cart.removeItem("Hotwheels Lamborghini");

cart.displayCart();