import React from "react";


export default function OrderCard({ product, price, quantity , checkout }) {


  const [quantityState, setQuantity] = React.useState(quantity);
 
  const handleIncrease = () => {
    setQuantity(quantityState + 1);
    checkout(price);
  }

  const handleDecrease = () => {
    if (quantityState > 0) {
      setQuantity(quantityState - 1);
      checkout(-price);
    }
  }

  return (
    <div className="order">
      <div>
        <h4>{product}</h4>
        <small>${price.toFixed(2)}</small>
      </div>

      <div className="order-quantity">
        <div className="order-button" onClick={handleDecrease} >-</div>
        <h4>{quantityState}</h4>
        <div className="order-button" onClick={handleIncrease} >+</div>
      </div>
    </div>
  );
}
