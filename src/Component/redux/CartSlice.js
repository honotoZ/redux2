import { createSlice } from '@reduxjs/toolkit';

const initialState={
    cartVal:[],
    cartNum:0
}

export const cartSlice=createSlice({
    name:"cart",
    initialState,
    reducers:{
        addToCart:(state,action)=>{
            state.cartVal.push(action.payload)
            state.cartNum++
        },
        removeFromCart:()=>{},
        emptyCart:()=>{}
    }
})
export const {addToCart,removeFromCart,emptyCart}=cartSlice.actions
export default cartSlice.reducer
