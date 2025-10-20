import { updateCartValue } from "./updateCartValue";

export const getCartProductFromLS = () => {
    let cartProducts = localStorage.getItem("cartProductLS");
    if(!cartProducts) {
        return [];
    }
    cartProducts = JSON.parse(cartProducts);
    //  to display number of items in cart icon
    updateCartValue(cartProducts);
   
    return cartProducts;
}