import * as cartService from "./services/cart.js";
import createItem from "./services/item.js";

const myCart = [];

const myWhishlist = [];

console.log("Welcome to your Shopee Cart!");

const item1 = await createItem("hotwheels ferrari", 20.99, 7);

const item2 = await createItem("hotwheels lamborghini", 39.99, 3);

console.log(item2.subtotal());

await cartService.addItem(myCart, item1);

await cartService.addItem(myWhishlist, item2);

console.log(" Shopee Cart TOTAL IS: !");

await cartService.calculateTotal(myCart);


