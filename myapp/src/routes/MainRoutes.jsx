import React from "react";
import Home from "../pages/Home/Home";
import { Routes, Route } from "react-router-dom";
import Contact from "../pages/contact/Contact";
import About from "../pages/about/About";
import Register from "../pages/Auth/Register";
import Login from "../pages/Auth/login/Login";
import Add from "../pages/add/Add";
import Cart from "../pages/Cart/Cart";
import Checkout from "../pages/Checkont/Checkout";

const MainRoutes = () => {
  const routes = [
    {
      link: "/",
      element: <Home />,
    },
    {
      link: "/contact",
      element: <Contact />,
    },
    {
      link: "/About",
      element: <About />,
    },
    {
      link: "/signIn",
      element: <Register />,
    },
    {
      link: "/login",
      element: <Login />,
    },
    {
      link: "/add",
      element: <Add />,
    },
    {
      link: "/cart",
      element: <Cart />,
    },
    {
      link: "/checkout",
      element: <Checkout />,
    },
  ];
  return (
    <Routes>
      {routes.map((item) => (
        <Route path={item.link} element={item.element} />
      ))}
    </Routes>
  );
};
export default MainRoutes;
