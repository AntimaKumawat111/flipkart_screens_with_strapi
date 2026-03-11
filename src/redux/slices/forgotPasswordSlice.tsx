import { BASE_URL } from "@/src/helpers/api/api";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { InitialStateProps } from "./loginSlice";

interface ForgotPasswordProps {
  email: string;
}

const initialState: InitialStateProps = {
  loading: false,
  data: [],
  error: null,
};

export const forgotPassword = createAsyncThunk(
  "forgotPassword/forgotPassword",
  async ({ email }: ForgotPasswordProps, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${BASE_URL}/auth/forgot-password`, {
        email: email,
      });
      console.log("response of forgotPasswordSlice", response.data);
      return response.data;
    } catch (error:any) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);

const ForgotPasswordSlice = createSlice({
  name: "forgotPassword",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(forgotPassword.pending, (state) => {
        state.loading = true;
      })
      .addCase(forgotPassword.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.error = null;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.loading = false;
        state.data = [];
        state.error = action.payload as string;
      });
  },
});

export default ForgotPasswordSlice.reducer;
