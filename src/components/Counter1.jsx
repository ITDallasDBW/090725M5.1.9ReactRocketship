import "./Counter.css";
import React, { useState } from "react";

function Counter() {
  const [cart, setCart] = useState({
    item: "apple",
    quantity: 0,
  });

//   Callback tricks
// 1. Use a callback to get the previous value
// 2. Spread out all properties of the prev state
// 3. Only change the property you need to change
  function removeApple() {
    setCart((prevCart) => ({ //Use callback
      ...prevCart, //Spread out properties
      quantity: prevCart.quantity - 1, //Change ONE 
    }));
  }

  function addApple() {
    setCart((prevCart) => ({
      ...prevCart,
      quantity: prevCart.quantity + 1,
    }));
  }

  return (
    <div className="counting">
      <button onClick={removeApple} className="countBtn minus">
        -
      </button>
      {cart.quantity}
      {cart.item}
      <button onClick={addApple} className="countBtn plus">
        +
      </button>
    </div>
  );
}

export default Counter;
