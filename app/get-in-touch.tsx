import React, { useState } from "react";

const GetInTouch = () => {
  const [item, setItem] = useState("");
  const [email, setEmail] = useState("");

  const handleAddToCart = () => {
    // Logic to add item to cart
    console.log(`Item added to cart: ${item}`);
  };

  const handleSendEmail = () => {
    // Logic to send email
    console.log(`Email sent to: ${email}`);
  };

  return (
    <div>
      <h1>Get in Touch</h1>
      <input
        type="text"
        placeholder="Item to add to cart"
        value={item}
        onChange={(e) => setItem(e.target.value)}
      />
      <button onClick={handleAddToCart}>Add to Cart</button>
      <br />
      <input
        type="email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button onClick={handleSendEmail}>Send Email</button>
    </div>
  );
};

export default GetInTouch;
