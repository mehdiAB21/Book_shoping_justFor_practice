import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchBooks = createAsyncThunk(
    "books/fetchBooks", 
    async () => {
        const response = await axios.get("http://localhost:9000/books")
        return response.data
    }
)

const initialState = {
    books: [],
    status: null
}


export const productsSlice = createSlice({
    name: "books",
    initialState,
    reducers:{},
    extraReducers: (builder) =>{
        builder.addCase(fetchBooks.pending, (state, action) =>{
            state.status = "pending"
        }),
        builder.addCase(fetchBooks.fulfilled, (state, action) =>{
            state.status = "success"
            state.books = action.payload
        }),
        builder.addCase(fetchBooks.rejected, (state, action) =>{
            state.status = "rejected"
            console.log(action.error)
            
        })
    }
}) 


export default productsSlice.reducer
