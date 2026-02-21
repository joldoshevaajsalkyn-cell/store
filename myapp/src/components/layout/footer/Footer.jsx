import React from "react";
import scss from "./footer.module.scss";
import Qr from "../../../assets/icons/Qr Code.svg";
import google from "../../../assets/icons/png-transparent-google-play-store-logo-google-play-app-store-android-wallets-text-label-logo.svg";
import apple from "../../../assets/icons/download-appstore.svg";
import face from "../../../assets/icons/Icon-Facebook.svg";
import insta from "../../../assets/icons/icon-instagram.svg";
import twit from "../../../assets/icons/Icon-Twitter.svg";
import In from "../../../assets/icons/Icon-Linkedin.svg";

const Footer = () => {
  return (
    <div id={scss.footer}>
      <div className="container">
        <div className={scss.footer}>
          <div className={scss.foo}>
            <h4>Exclusive</h4>
            <h5>Subscribe</h5>
            <h6>Get 10% off your first order</h6>
            <div className={scss.email}>
              <button>Enter your email</button>
            </div>
          </div>
          <div className={scss.f_tema}>
            <h4>Support</h4>
            <h6>
              111 Bijoy sarani, Dhaka, <br /> DH 1515, Bangladesh.{" "}
            </h6>
            <h6> exclusive@gmail.com</h6>
            <h6>+88015-88888-9999</h6>
          </div>
          <div className={scss.f_tema2}>
            <h4>Account</h4>
            <h6>My Account</h6>
            <h6>Login / Register</h6>
            <h6>Cart</h6>
            <h6>Wishlist</h6>
            <h6>Shop</h6>
          </div>
          <div className={scss.f_tema3}>
            <h4>Quick Link</h4>
            <h6>Privacy Policy</h6>
            <h6>Terms Of Use</h6>
            <h6>FAQ</h6>
            <h6>Contact</h6>
          </div>
          <div className={scss.f_tema4}>
            <h4>Download App</h4>
            <h6>Save $3 with App New User Only</h6>
            <div className={scss.img}>
              <img src={Qr} alt="" />
              <div className={scss.img2}>
                <img src={google} alt="" />
                <div className={scss.img3}>
                  <img src={apple} alt="" />
                </div>
              </div>
            </div>
            <div className={scss.im}>
              <img src={face} alt="" />
              <div className={scss.insta}>
                <img src={insta} alt="" />
              </div>
              <div className={scss.twit}>
                <img src={twit} alt="" />
              </div>
              <div className={scss.in}>
                <img src={In} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
