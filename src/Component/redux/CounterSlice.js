// counterSlice
// import createSlice() API from reduxjs/toolkit
// default import xxxxx
// empty Slice
// named export slice >>
// Slices are part of your store

import { createSlice } from "@reduxjs/toolkit";

const initialState={
    value:0
}

export const counterSlice=createSlice({
    name:"counter",
    initialState,
    reducers:{
        increment:(state,action)=>{
            state.value++;
            console.log("increment",state.value);
        },
        decrement:(state,action)=>{
            if(state.value>0){
                state.value--;
            }
            console.log("decrement",state.value);
        },
        reset:(state,action)=>{
            state.value=0;
            console.log("reset",state.value);
        },
        times:(state,action)=>{
            state.value*=2;
            console.log("times",state.value);
        } 
    }
})

export const {increment,decrement,reset,times}=counterSlice.actions
export default counterSlice.reducer

// create cartSlice
// create and provide to the store