import scss from "./Header.module.scss";
import Component from "../../../assets/image/Component 2.svg";
import wish from "../../../assets/image/Wishlist.svg";
import Cart from "../../../assets/image/Cart1 with buy.svg";
import { NavLink } from "react-router-dom";
import acc from "../../../assets/icons/user (1).svg";

const Header = () => {
  return (
    <div>
      <div id={scss.header}>
        <div className="container">
          <div className={scss.header}>
            <div className={scss.summer}>
              <h4>
                Summer Sale For All Swim Suits And Free Express Delivery - OFF
                50%!
              </h4>
              <div className={scss.shop}>
                <a href="#">ShopNow</a>
              </div>
            </div>
            <div className={scss.exc}>
              <NavLink to="/">

              <h4>Exclusive</h4>
              </NavLink>
              <nav>
                <NavLink to="/">
                  <p>Home</p>
                </NavLink>
                <NavLink to="/contact">
                  <p>Contact</p>
                </NavLink>
                <NavLink to="/about">
                  <p>About</p>
                </NavLink>
                <NavLink to="/signIn">
                  <p>Sign up</p>
                </NavLink>
                <NavLink to="add">
                  <p>Add</p>
                </NavLink>
              </nav>
              <div className={scss.inp}>
                <input type="text" placeholder="What are you looking for?" />
                {/* <img src={Component} alt="" /> */}
                <div className={scss.exclusiv_img}>
                  <img src={wish} alt="" />
                  <NavLink to="/cart">
                    <img src={Cart} alt="" />
                  </NavLink>
                  <NavLink to="/login">
                    <img src={acc} alt="" />
                  </NavLink>
                </div>
              </div>
            </div>
            <hr />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Header;
