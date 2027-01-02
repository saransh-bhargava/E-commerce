import { createSlice } from "@reduxjs/toolkit";

let initialState = {
  cart: {},
  wishlist: {},
  products: {},
};

// {id : {data : {} , qunatity : 2 }, id : {data : {} , qunatity : 2 }}

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      let productData = action.payload;
      state.cart[productData.id] = {
        data: productData,
        quantity: 1,
      };
    },
    removeFromCart: (state, action) => {
      let id = action.payload;
      delete state.cart[id];
    },
    increaseQuantity: (state, action) => {
      let id = action.payload;
      state.cart[id].quantity++;
    },
    decreaseQuantity: (state, action) => {
      let id = action.payload;
      if (state.cart[id].quantity > 1) {
        state.cart[id].quantity--;
      } else {
        delete state.cart[id];
      }
    },
    addToWishlist: ((state, action) => {
      let productData = action.payload;
      state.wishlist[productData.id] =
        productData
    }),
    removeFromWishlist: ((state, action) => {
      let id = action.payload
      delete state.wishlist[id];
    }),
    addProductById: ((state, action) => {
      let productData = action.payload;
      state.products[productData.id] = productData;
    }),
    addProductArrayById: ((state, action) => {
      let productData = action.payload;
      productData.forEach(function (productData) {
        state.products[productData.id] = productData;
      })
    })
  },
});

export const { addToCart, removeFromCart, decreaseQuantity, increaseQuantity, addToWishlist, removeFromWishlist, addProductById } =
  productSlice.actions;

export default productSlice.reducer;