import { createSlice } from "@reduxjs/toolkit";

let initialState = {
    cart: {},
};

export const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            let productData = action.payload;
            state.cart[productData.id] = {
                data: productData,
                quantity: 1
            }
        },
        removeFromCart: (state, action) => {
            let id = action.payload;
            delete state.cart[id];
        },
        decreaseQuantity: (state, action) => {
            let id = action.payload;
            if (state.cart[id].quantity == 1) {
                delete state.cart[id];
            }
            state.cart[id].quantity =- 1;
        },
        increaseQuantity: (state, action) => {
            let id = action.payload;
            state.cart[id].quantity =+ 1;
        },
    }
});

export const { addToCart, removeFromCart, decreaseQuantity, increaseQuantity } = productSlice.actions;

export default productSlice.reducer;