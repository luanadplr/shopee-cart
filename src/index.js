import createItem from "./services/item.js";

const cart = [];

console.log("🛒 Welcome to the your Shopee Cart!");

const item01 = await createItem("Pincel de Unha 💅", 20.99, 1);
const item02 = await createItem("Esmalte - Efeito Gel", 39.99, 3);

console.log(item02.subtotal());
