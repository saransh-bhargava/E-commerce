import React from "react";
import useWishlist from "../Hooks/useWishlist";

const WishListItem = ({ wishlistData }) => {
  let { data } = wishlistData;
  let { handleWishList } = useWishlist(data);
  let { title } = data;
  return (
    <div className="border-2 border-amber-400">
      <h1>{title}</h1>
      <button onClick={handleWishList}>Remove</button>
    </div>
  );
};

export default WishListItem;