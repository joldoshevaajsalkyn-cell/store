import scss from "./Home.module.scss";
import frame from "../../assets/icons/Frame 560.svg";
import line from "../../assets/image/Line 4.svg";
import { useProduct } from "../../components/context/MainContext";
import { useEffect } from "react";
import r17 from "../../assets/icons/Rectangle 17.svg";

const Home = () => {
  const { data, readProduct, deleteProduct, addOrder } = useProduct();

  useEffect(() => {
    readProduct();
  }, []);

  return (
    <div className="container">
      <div className={scss.menu}>
        <div className={scss.navP}>
          <nav>
            <p>Woman’s Fashion</p>
            <p>Men’s Fashion</p>
            <p>Electronics</p>
            <p>Home & Lifestyle</p>
            <p>Medicine</p>
            <p>Sports & Outdoor</p>
            <p>Baby’s & Toys</p>
            <p>Groceries & Pets</p>
            <p>Health & Beauty</p>
          </nav>
        </div>
        <img src={line} alt="" />
        <div className={scss.menuImg}>
          <img src={frame} alt="" />
        </div>
      </div>
      <div className={scss.home2}>
        <img src={r17} alt="" />
        <h2>Flash Sales</h2>
      </div>
      <div className={scss.home}>
        {data.map((item, idx) => (
          <div key={idx}>
            <img src={item.img} alt="" />
            <h5>{item.name}</h5>
            <h5>{item.price}$</h5>
            <div className={scss.btnDel}>
              <button
                onClick={() => {
                  addOrder({ item });
                }}
              >
                to order
              </button>
            </div>
            <button onClick={() => deleteProduct(item._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
