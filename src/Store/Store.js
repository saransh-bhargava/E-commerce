import { configureStore } from '@reduxjs/toolkit'
import productReducer from './ProductSlice.js'
import wishlistReducer from './WishListSlice.js'
 
export const store = configureStore({
  reducer: {
    product : productReducer,
    wishlist : wishlistReducer,
  }
})