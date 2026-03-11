import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./slices/productSlice";
import LoginSlice from "./slices/loginSlice";
import RegisterSlice from "./slices/registerSlice";
import ForgotPasswordSlice from "./slices/forgotPasswordSlice";
export const store = configureStore({
  reducer: {
    product: productSlice,
    login: LoginSlice,
    register: RegisterSlice,
    forgotPassword: ForgotPasswordSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
