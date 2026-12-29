import { createSlice } from '@reduxjs/toolkit'

let initialState = {
    wishlist: {},
};

export const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
        addToWishList: ((state, action) => {
            let wishlistData = action.payload;
            state.wishlist[wishlistData.id] = {
                data: wishlistData,
            }
        }),
        removeFromWishList: ((state, action) => {
            let id = action.payload
            delete state.wishlist[id];
        }),

    }
}
);

export const { addToWishList, removeFromWishList } = wishlistSlice.actions;

export default wishlistSlice.reducer;