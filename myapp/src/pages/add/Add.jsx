import { useState } from "react";
import { useProduct } from "../../components/context/MainContext";
import scss from "./Add.module.scss";

const Add = () => {
  const { addProduct } = useProduct();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [img, setImg] = useState("");

  const hundlClick = () => {
    const newProduct = {
      name: name,
      price: price,
      img: img,
      id: Date.now(),
    };
    addProduct(newProduct);
    setName("");
    setPrice("");
    setImg("");
  };
return (
    <div className={scss.add}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        type="text"
        placeholder="name"
      />
      <input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        type="text"
        placeholder="price"
      />
      <input
        value={img}
        onChange={(e) => setImg(e.target.value)}
        type="text"
        placeholder="URL"
      />
      <button onClick={hundlClick}>add</button>
    </div>
  );
};

export default Add;
