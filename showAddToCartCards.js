

import products from "./api/products.json";
import { fetchQuantityFromCartLS } from "./fetchQuantityFromCartLS";
import { getCartProductFromLS } from "./getCartProduct";
import { incrementDecrement } from "./incrementDecrement";
import { removeProdFromCart } from "./removeProdFromCart";
import { updateCartProductTotal } from "./updateCartProductTotal";

let cartProducts = getCartProductFromLS();

let filteredProducts = products.filter( (curProd) => {
    // console.log(curProd.id);
    return cartProducts.some((curElem) => curElem.id === curProd.id);

} );
console.log(filteredProducts);


// -----------------------------------------------------
// to update the addToCart page
// --------------------------------------------------------
const cartElement = document.querySelector("#productCartContainer");
const templateContainer = document.querySelector("#productCartTemplate");

const showCartProduct = () => {
    filteredProducts.forEach( (curProd) => {
        // Desttrcuturing the product object
        const { category, id, image, name, stock, price } = curProd;
        let productClone = document.importNode(templateContainer.content, true);

        const lsActualData = fetchQuantityFromCartLS(id, price);

        productClone.querySelector("#cardValue").setAttribute("id", `card${id}`);
        productClone.querySelector(".category").textContent = category;
        productClone.querySelector(".productName").textContent = name;
        productClone.querySelector(".productImage").src = image;

        productClone.querySelector(".productQuantity").textContent =
            lsActualData.quantity;
        productClone.querySelector(".productPrice").textContent =
            lsActualData.price;


        // handle increment and decrement button in add to cart page
        //  event delegation, clicking parent .. it will effect to its children also
        productClone
            .querySelector(".stockElement")
            .addEventListener("click", (event) => {
            incrementDecrement(event, id, stock, price);
        });    


        productClone.querySelector(".remove-to-cart-button").addEventListener("click", () => {
            removeProdFromCart(id);
        });

        cartElement.appendChild(productClone);

    } );
}
 
// -----------------------------------------------------
// Showing the cartProducts
// --------------------------------------------------------
showCartProduct();

// calculating the card total in our cartProducts page
updateCartProductTotal();
