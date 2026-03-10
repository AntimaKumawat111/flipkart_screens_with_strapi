import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./slices/productSlice";
import LoginSlice from "./slices/loginSlice";
import RegisterSlice from "./slices/registerSlice";

export const store = configureStore({
  reducer: {
    product: productSlice,
    auth: LoginSlice,
    register: RegisterSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
