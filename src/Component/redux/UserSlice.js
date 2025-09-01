import { createSlice } from "@reduxjs/toolkit";

const initialState={
    value:0
}

export const userSlice=createSlice({
    name:"user",
    initialState,
    reducers:{
        addName:()=>{},
        removeName:()=>{},
        changeName:()=>{}
    }
})
export const {addName,removeName,changeName}=userSlice.actions
export default userSlice.reducer