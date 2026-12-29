import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToWishList, removeFromWishList } from "../Store/WishListSlice";

const useWishlist = (productData) => {
  const wishListData = useSelector((store) => store.wishlist.wishlist);
  const dispatch = useDispatch();
  const isProductInWishList = wishListData[productData?.id] ? true : false;

  function handleWishList() {
    console.log("is called ");
    if (isProductInWishList) {
      dispatch(removeFromWishList(productData?.id));
    } else {
      dispatch(addToWishList(productData));
    }
  }

  return { isProductInWishList, handleWishList };
};

export default useWishlist;
