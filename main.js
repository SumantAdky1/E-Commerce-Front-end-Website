import "./style.css";

import products from "./api/products.json";  // products is a variable

import { showProductContainer } from "./homeProductCards";
 
// console.log(products);   // gives an Array of Objects

// Define a function named `showProductContainer` that takes an array of products as input.

showProductContainer(products);
