import React from "react";
import Navbar from "../Components/Navbar";
import { useSelector } from "react-redux";
import WishListItem from "../Components/CartItem";

const WishList = () => {
  const wishListData = useSelector((store) => store.wishList.wishList);
  const wishListArray = Object.values(wishListData);

  return (
    <div>
      <Navbar />
      {wishListArray.map(function (wishListObj) {
        return <WishListItem wishListData={cartObj}></WishListItem>;
      })}
    </div>
  );
};

export default WishList;
