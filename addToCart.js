import { getCartProductFromLS } from "./getCartProduct";
import { showToast } from "./showToast";
import { updateCartValue } from "./updateCartValue";


getCartProductFromLS();
export const addToCart = (event, id, stock) => {


    let arrLocalStorageProduct = getCartProductFromLS();


    const currentProdElem = document.querySelector(`#card${id}`);
    // console.log(currentProdElem);

    let quantity = currentProdElem.querySelector(".productQuantity").innerText;
     
    let price = currentProdElem.querySelector(".productPrice").innerText;

    // console.log(quantity, price);   // 1 ₹149.99 ....  remove ₹

    price = price.replace("₹","");


    let existingProd = arrLocalStorageProduct.find( (curProd) => curProd.id ===  id ); 

    if(existingProd && quantity > 1) {

        quantity =  Number(existingProd.quantity) * Number(quantity);

        price = Number(price * quantity);
        let updatedCart = {id, quantity, price};

        updatedCart = arrLocalStorageProduct.map((curProd) => {
            // if(curProd.id === id) {
            //     // id : id;
            //     // quantity: quantity;
            //         // OR
            //     // id, quantity, price
            //         // OR
            //     updatedCart;
            // } else {
            //     curProd;
            // }

            //  OR
            return (curProd.id === id ? updatedCart : curProd);

        });
        localStorage.setItem("cartProductLS", JSON.stringify(updatedCart));

        // show toaste when product added to the cart
        showToast("add", id);

    }

    if(existingProd) {
        // alert("Product already in cart");
        return false;
    }

    price = Number(price * quantity);
    // console.log(price);   // 149.99 * quantity

    quantity = Number(quantity);    // to get in Integer

    // let updateCart = {id, quantity, price};
    arrLocalStorageProduct.push({id, quantity, price});

    localStorage.setItem("cartProductLS", JSON.stringify(arrLocalStorageProduct));
     
 
    //  to display number of items in cart icon
    updateCartValue(arrLocalStorageProduct);

    // show toaste when product added to the cart
        showToast("add", id);

};