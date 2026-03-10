import { BASE_URL } from "@/src/helpers/api/api";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export interface ProductProps {
  id: string;
  name: string;
  price: number;
  description: string;
  imageUrl: string;
  discountPercent: number;
  hotDeal: boolean;
  sponsered: boolean;
  productImage: {
    url: string;
  };
  availableOffers?: [];
  color?: [];
  highlights?: [];
}

interface ProductState {
  loading: boolean;
  items: ProductProps[];
  error: string | null;
}

const initialState: ProductState = {
  items: [],
  loading: false,
  error: null,
};

export const getProducts = createAsyncThunk("product/getProducts", async () => {
  try {
    const response = await axios.get(
      `${BASE_URL}/product-datas?populate=*&pagination[limit]=100`,
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
});

export const deleteProduct = createAsyncThunk(
  "product/deleteProduct",
  async (documentId: string) => {
    try {
      const response = await axios.delete(
        `${BASE_URL}/product-datas/${documentId}`,
      );
      console.log("response of deletePrduct", response);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
);

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getProducts.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(getProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload.data;
    });
    builder.addCase(getProducts.rejected, (state, action) => {
      state.loading = false;
      state.error = action.error.message || "Failed to fetch products";
    });
    builder.addCase(deleteProduct.pending, (state) => {
      state.loading = true;
      state.items = [];
    });
    builder.addCase(deleteProduct.fulfilled, (state, action) => {
      state.loading = true;
      state.items = action.payload;
      state.error = null;
    });
    builder.addCase(deleteProduct.rejected, (state, action) => {
      state.loading = false;
      state.items = [];
      state.error = action.error.message || "Failed to delete product";
    });
  },
});

export default productSlice.reducer;
