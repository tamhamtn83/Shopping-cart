import { useState } from "react";
import { useOutletContext } from "react-router";

import DisplayCartProducts from "./DisplayCartProducts.jsx";

function Cart() {
  const { cartItem, setCartItem } = useOutletContext();
  const {setCountCartItems }  = useOutletContext();

  console.log(cartItem);
 

    

    
  return (
    <>
      <DisplayCartProducts 
      setCartItem={setCartItem}
      cartItem={cartItem}
      setCountCartItems={setCountCartItems}
      />
       
    </>
  );
}
export default Cart;
