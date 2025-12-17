import { configureStore } from "@reduxjs/toolkit";
import  productsSliceReducer from "../slice/products"
// import { fetchBooks } from "../slice/products";
import cartSliceReducer from "../slice/cartSlice";
import { bookApi } from "../api/api";


export const store = configureStore({
    reducer: {
        books: productsSliceReducer,
        cartItems: cartSliceReducer,
        [bookApi.reducerPath]: bookApi.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(bookApi.middleware)
    })

// store.dispatch(fetchBooks())
store.dispatch(bookApi.endpoints.getBooks.initiate())