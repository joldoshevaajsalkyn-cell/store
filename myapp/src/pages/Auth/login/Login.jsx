import scss from "./Login.module.scss";
import tel from "../../../assets/image/gggg.svg";

const Login = () => {
  return (
    <div>
      <div className="container">
        <div className={scss.login}>
          <img src={tel} alt="" />
          <div className={scss.log}>
            <h2>Log in to Exclusive</h2>
            <h5>Enter your details below</h5>
            <div className={scss.inp}>
              <input type="text" placeholder="Email or Phone Number" />
              <input type="text" placeholder="Password" />
            </div>
            <div className={scss.bt}>
              <button>Log In</button>
              <h5>Forget Password?</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
