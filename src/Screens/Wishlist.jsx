import React from "react";
import Navbar from "../Components/Navbar";
import { useSelector } from "react-redux";
import WishListItem from "../Components/WishListItem";

const WishList = () => {
  const wishListData = useSelector((store) => store.wishlist.wishlist);
  const wishListArray = Object.values(wishListData);

  return (
    <div>
      <Navbar />
      {wishListArray.map(function (wishListObj) {
        return <WishListItem key = {wishListObj.data.id} wishlistData={wishListObj}></WishListItem>;
      })}
    </div>
  );
};

export default WishList;
