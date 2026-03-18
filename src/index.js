import createItem from "./services/item.js";
import * as cartService from "./services/cart.js";

const cart = [];
const myWishlist = [];

console.log("🛒 Welcome to the your Shopee Cart!");

const item01 = await createItem("Pincel de Unha 💅", 20.99, 7);
const item02 = await createItem("Esmalte - Efeito Gel", 39.99, 3);

await cartService.addItem(cart, item01);
await cartService.addItem(cart, item02);

console.log("💵 ShopeeCart TOTAL IS:");
await cartService.totalCart(cart);

await cartService.addItem(myWishlist, item02);
console.log("--------------------");
console.log("💌 LISTA DE DESEJOS:");
console.log(myWishlist.map((item) => item.name));
