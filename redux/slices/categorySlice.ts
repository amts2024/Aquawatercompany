import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

interface CategoryState {
  items: any[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: CategoryState = {
  items: [],
  status: 'idle',
  error: null,
};

export const fetchCategories = createAsyncThunk('category/fetchCategories', async () => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://water-backend-1-93oe.onrender.com'}/category`);
  return response.json();
});

export const createCategory = createAsyncThunk('category/createCategory', async (categoryData: any) => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://water-backend-1-93oe.onrender.com'}/category`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(categoryData),
  });
  return response.json();
});

const categorySlice = createSlice({
  name: 'category',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || null;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.items.push(action.payload);
      });
  },
});

export default categorySlice.reducer;
