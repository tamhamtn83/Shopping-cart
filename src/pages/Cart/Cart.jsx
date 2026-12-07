import { useState } from "react";
import { useOutletContext } from "react-router";

import DisplayCartProducts from "./DisplayCartProducts.jsx";

function Cart() {
  const { cartItem, setCartItem } = useOutletContext();

  console.log(cartItem);
 

    

    
  return (
    <>
      <DisplayCartProducts cartItem={cartItem} />
       
    </>
  );
}
export default Cart;
