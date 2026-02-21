import scss from "./About.module.scss";
import ab from "../../assets/image/portrait-two-african-females-holding-shopping-bags-while-reacting-something-their-smartphone 1.svg";
import ser1 from "../../assets/icons/Services.svg";
import icon from "../../assets/icons/Services (2).svg";
import gr from "../../assets/icons/Services.svg";
import ser2 from "../../assets/icons/Services (1).svg";
import w46 from "../../assets/icons/image 46.svg";
import w51 from "../../assets/icons/image 51.svg";
import w47 from "../../assets/icons/image 47.svg";
// import tw from "../../assets/icons/Vector (3).svg";
// import ins from "../../assets/icons/Group (1).svg";
// import ink from "../../assets/icons/Icon-Linkedin (1).svg";
import el from "../../assets/icons/Ellipse 7.svg";
import group from "../../assets/icons/Group 1000005940 (1).svg";
import s1 from "../../assets/icons/Services (3).svg";
import s2 from "../../assets/icons/Services (4).svg";
import s3 from "../../assets/icons/Services (5).svg";
const About = () => {
  return (
    <div>
      <div className="container">
        <div className={scss.about}>
          <div className={scss.about_text}>
            <h2>Our Story</h2>
            <p>
              Launced in 2015, Exclusive is South Asia’s premier online shopping
              makterplace with an active presense in Bangladesh. Supported by
              wide range of tailored marketing, data and service solutions,
              Exclusive has 10,500 sallers and 300 brands and serves 3 millioons
              customers across the region. <br />
            </p>
            <p>
              Exclusive has more than 1 Million products to offer, growing at a
              very fast. Exclusive offers a diverse assotment in categories
              ranging from consumer.
            </p>
          </div>

          <div className={scss.ab_img}>
            <img src={ab} alt="" />
          </div>
        </div>
        <div className={scss.block}>
          <div className={scss.ab}>
            <img src={ser1} alt="" />
            <h2>10.5k </h2>
            <h5>Sallers active our site</h5>
          </div>
          <div className={scss.ab}>
            <img src={icon} alt="" />
            <h2>33k</h2>
            <h5>Mopnthly Produduct Sale</h5>
          </div>
          <div className={scss.ab}>
            <img src={gr} alt="" />
            <h2>45.5k</h2>
            <h5>Customer active in our site</h5>
          </div>
          <div className={scss.ab}>
            <img src={ser2} alt="" />
            <h2>25k</h2>
            <h5>Anual gross sale in our site</h5>
          </div>
        </div>
        <div className={scss.block2}>
          <div className={scss.adam}>
            <img src={w46} alt="" />
            <h3>Tom Cruise</h3>
            <h5>Founder & Chairman</h5>
            <div className={scss.adam_img}>
              {/* <img src={tw} alt="" />
              <img src={ins} alt="" />
              <img src={ink} alt="" /> */}
            </div>
          </div>
          <div className={scss.adam}>
            <img src={w51} alt="" />
            <h3>Emma Watson</h3>
            <h5>Managing Director</h5>
            <div className={scss.adam_img}>
              {/* <img src={tw} alt="" />
              <img src={ins} alt="" />
              <img src={ink} alt="" /> */}
            </div>
          </div>
          <div className={scss.adam}>
            <img src={w47} alt="" />
            <h3>Smith</h3>
            <h5>Product Designer</h5>
            <div className={scss.adam_img}>
              {/* <img src={tw} alt="" />
              <img src={ins} alt="" />
              <img src={ink} alt="" /> */}
            </div>
          </div>
        </div>
        <div className={scss.t}>
          <img src={el} alt="" />
          <img src={el} alt="" />
          <img src={group} alt="" />
          <img src={el} alt="" />
          <img src={el} alt="" />
        </div>
        <div className={scss.block3}>
          <div className={scss.b}>
            <img src={s1} alt="" />
            <h4>FREE AND FAST DELIVERY</h4>
            <h6>Free delivery for all orders over $140</h6>
          </div>
          <div className={scss.b}>
            <img src={s2} alt="" />
            <h4>24/7 CUSTOMER SERVICE</h4>
            <h6>Friendly 24/7 customer support</h6>
          </div>
          <div className={scss.b}>
            <img src={s3} alt="" />
            <h4>MONEY BACK GUARANTEE</h4>
            <h6>We reurn money within 30 days</h6>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
