import { BASE_URL } from "@/src/helpers/api/api";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "sonner";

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

export const register = createAsyncThunk(
  "register/createUser",
  async ({ username, email, password }: UserDataProps, { rejectWithValue }) => {
    try {
      console.log("email from RegisterSlice", email);
      console.log("password from RegisterSlice", password);
      const response = await axios.post(`${BASE_URL}/auth/local/register`, {
        username: username,
        email: email,
        password: password,
      });

      if (response?.data) {
        localStorage.setItem("API_TOKEN", response.data.jwt);
        toast.success(
          "Your account is registered successfuly ! Please log in now",
          { position: "top-right" },
        );
      }
      return response.data;
    } catch (error: any) {
      console.log("Error in register createUser api", error);
      return (
        rejectWithValue(error?.response?.data?.error?.message) ||
        "Registration failed"
      );
    }
  },
);

const RegisterSlice = createSlice({
  name: "register",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(register.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(register.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
    });
    builder.addCase(register.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
      console.log("{}{]][]}}", action.payload);
    });
  },
});

export default RegisterSlice.reducer;
