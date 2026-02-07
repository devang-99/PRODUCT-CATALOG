import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


export const fetchProducts = createAsyncThunk("product/fetchProducts", async (_, { rejectWithValue }) => {
    try {
        const res = await fetch("https://dummyjson.com/products")
        if (!res.ok) {
            // throw new Error("Failed to fetch products")
            return rejectWithValue("Failed to fetch Product")
        }
        return await  res.json()
    }
    catch (error) {
        // throw new Error(error.message || "Something went wrong")
        return rejectWithValue(error.message)
    }
})

console.dir(fetchProducts);

const productSlice = createSlice({
    name: "product",
    initialState: {
        products: [],
        loading: false,
        error: "",
    },
    // reducers:{

    // },
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.pending,(state)=>{
            state.loading = true
        }).addCase(fetchProducts.fulfilled,(state,action)=>{
            state.loading = false;
            state.products = action.payload.products
        }).addCase(fetchProducts.rejected,(state,action)=>{
            state.loading = false;
            state.error = action.payload || "Something Went Wrong"
        })
    }
})


export default productSlice.reducer