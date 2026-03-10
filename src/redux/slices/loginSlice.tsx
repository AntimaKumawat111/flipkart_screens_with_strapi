import { BASE_URL } from "@/src/helpers/api/api";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface UserDataProps {
  username?: string;
  email: string;
  password: string;
}

interface InitialStateProps {
  loading: boolean;
  data: any | null;
  error: string | null;
}

const initialState: InitialStateProps = {
  loading: false,
  data: [],
  error: null,
};

export const login = createAsyncThunk(
  "login/getUser",
  async ({ email, password }: UserDataProps) => {
    try {
      console.log("email from login", email);
      console.log("password from login", password);
      const response = await axios.post(`${BASE_URL}/auth/local`, {
        identifier: email,
        password: password,
      });

      console.log("response of Login api", response.data);
      return response.data;
    } catch (error) {
      console.log("Error in login getuser api", error);
      throw error;
    }
  },
);

const LoginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(login.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(login.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
    });
    builder.addCase(login.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Login failed";
    });
  },
});

export default LoginSlice.reducer;
