const {
    addItem,
    removeItem,
    getTotalItems
} = require("./cart");

const cart = {};

console.log("Starting cart:");
console.log(cart);

addItem(cart, "apple", 3);
addItem(cart, "banana", 2);

console.log("Cart after adding items:");
console.log(cart);

console.log("Total items:");
console.log(getTotalItems(cart));

removeItem(cart, "apple");

console.log("Cart after removing apple:");
console.log(cart);