import { createSlice } from "@reduxjs/toolkit";

let initialState = {
    carts: {},
};

export const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
        addToCart: () => { },
        removeFromCart: () => { },
        decreaseQuantity: () => { },
        increaseQuantity: () => { },
    }
});

export const { addToCart, removeFromCart, decreaseQuantity, increaseQuantity } = productSlice.actions;

export default productSlice.reducer;