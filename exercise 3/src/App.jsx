import React from "react";

import OrderCard from "./components/OrderCard";
import CheckoutButton from "./components/CheckoutButton";

const ORDERS = [
  {
    product: "Banana",
    price: 54.6,
    quantity: 3,
  },
  {
    product: "Computer",
    price: 100.5,
    quantity: 4,
  },
  {
    product: "Table",
    price: 1070,
    quantity: 3,
  },
]; 

 const total = ORDERS.reduce((acc, order) => acc + order.price * order.quantity, 0);

export default function App() {
  const [orders, setOrders] = React.useState(ORDERS); 
  const [totalState, setTotal] = React.useState(total);

  function updateTotal(newPrice) {
    setTotal(prevTotal => prevTotal + newPrice);
  }



 

  return (
    <>
      <header>
        <h1>Your orders</h1>
      </header>

      <div className="order-list">
        {orders.map((order, index) => (
          <OrderCard
            key={index}
            product={order.product}
            price={order.price}
            quantity={order.quantity}
            checkout={updateTotal}
          />
        ))}
      </div>

      <CheckoutButton total={totalState.toFixed(2)}></CheckoutButton>
    </>
  );
}
