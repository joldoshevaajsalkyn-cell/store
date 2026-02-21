import React, { useEffect } from "react";

import scss from "./Checkout.module.scss";
import { useProduct } from "../../components/context/MainContext";

const Checkout = () => {
  const { check, readCheck, deleteCheck } = useProduct();

  useEffect(() => {
    readCheck();
  }, []);

  return (
    <div className="container">
      <div className={scss.checkOut}>
        <div className={scss.inp}>
          <h4>First Name*</h4>
          <input type="text" />
          <h4>Company Name</h4>
          <input type="text" />
          <h4>Street Address*</h4>
          <input type="text" />
          <h4>Apartment, floor, etc. (optional)</h4>
          <input type="text" />
          <h4>Town/City*</h4>
          <input type="text" />
          <h4>Phone Number*</h4>
          <input type="text" />
          <h4>Email Address*</h4>
          <input type="text" />
        </div>

        <div className={scss.Check}>
          {check.map((item, idx) => (
            <div key={idx}>
              <h3>{item.item.item.name}</h3>
              <h3>{item.item.item.price}$</h3>
              <img src={item.item.item.img} alt="" />
              <button onClick={() => deleteCheck(item._id)}>delete</button>
            </div>
          ))}
          <h5>Subtotal</h5>
          <h5>Shipping:</h5>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
