import createItem from "./services/item.js";
import * as cartService from "./services/cart.js";

const cart = [];
const myWishlist = [];

console.log("🛒 Welcome to the your Shopee Cart!");

const item01 = await createItem("Pincel de Unha 💅", 20.99, 7);
const item02 = await createItem("Esmalte - Efeito Gel", 39.99, 3);
const item03 = await createItem("Pelúcia Cheetara 🐈‍⬛", 0.99, 20);
const item04 = await createItem("Teste...", 2, 3);

// Adicionando itens ao carrinho
await cartService.addItem(cart, item01);
await cartService.addItem(cart, item02);
await cartService.addItem(cart, item03);
await cartService.addItem(cart, item04);

// Removendo a quantidade de um determinado item
await cartService.removeItem(cart, item04);

// Display para mostrar todo o carrinho
await cartService.displayCart(cart);

// Deletando itens do carrinho
// await cartService.deleteItem(cart, item03.name);

// Calculando e mostrando o total do carrinho
await cartService.totalCart(cart);

// Adicionando itens a wishlist
console.log("\n--------------------");
await cartService.addItem(myWishlist, item02);
console.log("💌 LISTA DE DESEJOS:");
console.log(myWishlist.map((item) => item.name));
