import "./Product.css";
import QuantityPicker from "./QuantityPicker";
import { useState } from "react";

function Product(props) {
  const [quantity, setQuantity] = useState(1);

  function handleQuantityChange(qty) {
    setQuantity(qty);
  }

  function getTotal() {
    return (props.data.price * quantity).toFixed(2);
  }

  return (
    <div className="product">
      <img
        className="product-img"
        src={"/images/" + props.data.image}
        alt={props.data.title}
      />

      <h5 className="product-title">{props.data.title}</h5>

      <div className="product-details">
        <label className="product-name">{props.data.title}</label>
        <label className="product-price">${props.data.price}</label>
        <label className="total-price">Total: ${getTotal()}</label>
      </div>

      {/* Reusable component to pick number of products */}
      <QuantityPicker onChange={handleQuantityChange} />

      <button className="btn-add">Add to Cart</button>
    </div>
  );
}

export default Product;
