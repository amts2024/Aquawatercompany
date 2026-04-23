import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

interface ProductState {
  items: any[];
  selectedProduct: any | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: ProductState = {
  items: [],
  selectedProduct: null,
  status: 'idle',
  error: null,
};

export const fetchProducts = createAsyncThunk('product/fetchProducts', async () => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://water-backend-1-93oe.onrender.com'}/product`);
  return response.json();
});

export const fetchProductBySlug = createAsyncThunk('product/fetchProductBySlug', async (slug: string) => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://water-backend-1-93oe.onrender.com'}/product/${slug}`);
  return response.json();
});

export const createProduct = createAsyncThunk('product/createProduct', async (productData: any) => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://water-backend-1-93oe.onrender.com'}/product`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(productData),
  });
  return response.json();
});

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || null;
      })
      .addCase(fetchProductBySlug.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProductBySlug.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.selectedProduct = action.payload;
      })
      .addCase(fetchProductBySlug.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.items.push(action.payload);
      });
  },
});

export const { setSelectedProduct } = productSlice.actions;

export default productSlice.reducer;
