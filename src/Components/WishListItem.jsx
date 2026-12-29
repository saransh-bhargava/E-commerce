import React from "react";
import useWishlist from "../Hooks/useWishlist";

const WishListItem = ({ cartData }) => {
  let { data, quantity } = cartData;
  let { handleCart } = useCart(data);
  let { title } = data;
  return (
    <div className="border-2 border-amber-400">
      <h1>{title}</h1>
      <button onClick={handleCart}>Remove</button>
    </div>
  );
};

export default WishListItem;