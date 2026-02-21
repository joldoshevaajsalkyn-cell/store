import scss from "./Register.module.scss";
import { NavLink } from "react-router";
import bShop from "../../assets/image/dl.beatsnoop 1.svg";

const Register = () => {
  return (
    <div className={scss.sinUp}>
      <div className="container">
        <div className={scss.telImg}>
          <img src={bShop} alt="" />
          <div className={scss.sinUpInp}>
            <h2>Create an account</h2>
            <h6>Enter your details below</h6>
            <div className={scss.regis}>
              <input type="text" placeholder="Name" />
              <input type="text" placeholder="Email or Phone Number" />
              <input type="text" placeholder="Password" />
            </div>
            <div className={scss.rBtn}>
              <button>Create Account</button>
            </div>
            <div className={scss.btn2}>
              <button>Sign up with Google</button>
            </div>
            <div className={scss.h5}>
              <h5>Already have account?</h5>
              <div className={scss.login}>
                <NavLink to="/login">
                  <p>log in</p>
                </NavLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
