import scss from "./contact.module.scss";
import phone from "../../assets/icons/icons-phone.svg";
import email from "../../assets/icons/icons-mail.svg";

const Contact = () => {
  return (
    <div>
      <div id={scss.contact}>
        <div className="container">
          <div className={scss.Contact}>
            <div className={scss.contact}>
              <div className={scss.phon}>
                <div className={scss.phone}>
                  <img src={phone} alt="" />
                  <h4>Call To Us</h4>
                </div>
                <h5>We are available 24/7, 7 days a week.</h5>
                <h5>Phone: +8801611112222</h5>
              </div>
              <div className={scss.emaill}>
                <div className={scss.email}>
                  <img src={email} alt="" />
                  <h4>Write To US</h4>
                </div>
                <h5>
                  Fill out our form and we will contact <br /> you within 24
                  hours.
                </h5>
                <h5>Emails: customer@exclusive.com</h5>
                <h5>Emails: support@exclusive.com</h5>
              </div>
            </div>
            <div className={scss.input}>
              <div className={scss.in}>
                <input type="text" placeholder="Your Name *" />
                <input type="text" placeholder="Your Email *" />
                <input type="text" placeholder="Your Phone *" />
              </div>
              <div className={scss.input2}>
                <input type="text" placeholder="Your Massage" />
              </div>
              <div className={scss.btn}>
                <button>Send Massage</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
