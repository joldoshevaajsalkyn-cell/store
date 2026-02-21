import React, { createContext, useContext, useState } from "react";
import axios from "axios";

const productContext = createContext();
export const useProduct = () => useContext(productContext);

const MainContext = ({ children }) => {
  const API = "https://api-crud.elcho.dev/api/v1/34fd4-ce5e5-420fe/data";
  const Order_API = "https://api-crud.elcho.dev/api/v1/5eb45-44e7c-d9857/cart";
  const Check_API = "https://api-crud.elcho.dev/api/v1/e71fd-79939-cc109/check";
  const [data, setData] = useState([]);
  const [orders, setOrder] = useState([]);
  const [check, setCheck] = useState([]);

  async function addProduct(newProduct) {
    await axios.post(API, newProduct);
    readProduct();
  }
  async function readProduct() {
    let { data } = await axios.get(API);
    setData(data.data);
  }
  async function deleteProduct(id) {
    await axios.delete(`${API}/${id}`);
    readProduct();
  }

  //! order
  async function addOrder(newOrder) {
    await axios.post(Order_API, newOrder);
    readOrder();
  }
  async function readOrder() {
    let { data } = await axios.get(Order_API);
    setOrder(data.data);
  }
  async function deleteOrder(id) {
    await axios.delete(`${Order_API}/${id}`);
    readOrder();
  }
  //! checkOut

  async function addCheck(newCheck) {
    await axios.post(Check_API, newCheck);
    readCheck();
  }
  async function readCheck() {
    let { data } = await axios.get(Check_API);
    setCheck(data.data);
  }
  async function deleteCheck(id) {
    await axios.delete(`${Check_API}/${id}`);
    readCheck();
  }

  const values = {
    addProduct,
    readProduct,
    data,
    deleteProduct,

    addOrder,
    readOrder,
    orders,
    deleteOrder,

    addCheck,
    readCheck,
    check,
    deleteCheck,
  };

  return (
    <productContext.Provider value={values}>{children}</productContext.Provider>
  );
};

export default MainContext;
