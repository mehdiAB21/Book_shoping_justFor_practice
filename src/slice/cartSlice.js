import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";



const initialState = {
    products: localStorage.getItem("cartItems") ? 
        JSON.parse(localStorage.getItem("cartItems")) : [],
}


const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const existingIndex = state.products.findIndex(item => item.id === action.payload.id)

            if(existingIndex >= 0){
                state.products[existingIndex] = {
                    ...state.products[existingIndex],
                    qty: state.products[existingIndex].qty + 1
                    
                }
                toast.info("تعداد با موفقیت افزایش یافت")
            }
            else{
                state.products.push({...action.payload, qty:1})
                toast.success("محصول به سبد اضافه شد")
            }

            localStorage.setItem("cartItems", JSON.stringify(state.products))
        },
        deletedOfCart: (state, action) => {
            const existingProduct = state.products.find(item => item.id === action.payload.id)
            const existingIndex = state.products.findIndex(item => item.id === action.payload.id)
            n
            if(existingProduct.qty > 1){
                state.products[existingIndex] = {
                    ...state.products[existingIndex],
                    qty: state.products[existingIndex].qty - 1
                    
                }
                toast.info("تعداد با موفقیت افزایش یافت")
            }else{
                state.products.pop({...action.payload, qty:1})
                toast.success("محصول به سبد اضافه شد")
            }
    }
    }
})

export default cartSlice.reducer

export const { addToCart, deletedOfCart } = cartSlice.actions