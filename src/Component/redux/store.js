// Import configureStore() API from redux toolkit
// default import
// empty redux store
// export it
// configure store >> object of slices >> named reducer >> object of sliceName

import { configureStore } from "@reduxjs/toolkit";
import cartSlice from "./CartSlice";
import counterSlice from "./CounterSlice";
import userSlice from "./UserSlice";

const store = configureStore({
    reducer:{
        counter:counterSlice,
        cart:cartSlice,
        user:userSlice
    }
})
export default store