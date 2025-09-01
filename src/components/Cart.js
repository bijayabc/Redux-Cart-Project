import React from "react";
import "./Cart.css";
import { useDispatch, useSelector } from "react-redux";
import { setShowCart } from "../store/cart-slice";
const Cart = () => {
  const quantity = useSelector(state => state.cart.totalQuantity);
  const dispatch = useDispatch()

  const handleClick = () => {
    dispatch(setShowCart())
  }

  return (
    <div className="cartIcon" onClick={handleClick}>
      <h3>Cart: {quantity} Products</h3>
    </div>
  );
};

export default Cart;
