import React, { useEffect, useState } from "react";
import { useProduct } from "../../components/context/MainContext";
import scss from "./Cart.module.scss";
import { NavLink } from "react-router";

const Cart = () => {
  const [count, setCount] = useState(0);
  const { readOrder, orders, deleteOrder, addCheck } = useProduct();

  useEffect(() => {
    readOrder();
  }, []);

  return (
    <div className="container">
      <div className={scss.cart}>
        {orders.map((item, idx) => (
          <div key={idx}>
            <h5>{item.item.name}</h5>
            <h5>{item.item.price}$</h5>
            <img src={item.item.img} alt="" />
            <button onClick={() => deleteOrder(item._id)}>Delete</button>
            <button onClick={() => setCount(count === 0 ? 0 : count - 1)}>
              -
            </button>
            <h4>{count}</h4>
            <button onClick={() => setCount(count + 1)}>+</button>
            <NavLink to="/checkout">
              <button onClick={() => addCheck({ item })}>
                Procees to checkout
              </button>
            </NavLink>
          </div>
        ))}
      </div>
      <div className={scss.chek}>
        <h3>Cart Total</h3>
        <h5>Subtotal:</h5>
        <h5>Shipping</h5>
        <h5>Total:</h5>
      </div>
    </div>
  );
};

export default Cart;
