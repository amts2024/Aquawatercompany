import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

interface SparePartState {
  items: any[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: SparePartState = {
  items: [],
  status: 'idle',
  error: null,
};

export const fetchSpareParts = createAsyncThunk('sparePart/fetchSpareParts', async (_, { rejectWithValue }) => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://water-backend-1-93oe.onrender.com'}/spare-parts`);
    const data = await response.json();
    if (!response.ok) return rejectWithValue(data.message || 'Failed to fetch');
    return data;
  } catch (error: any) {
    return rejectWithValue(error.message || 'Network error');
  }
});

export const createSparePart = createAsyncThunk('sparePart/createSparePart', async (partData: any, { rejectWithValue }) => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://water-backend-1-93oe.onrender.com'}/spare-parts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(partData),
    });
    
    const data = await response.json();
    
    if (!response.ok) {
      return rejectWithValue(data.message || 'Failed to create spare part');
    }
    
    return data;
  } catch (error: any) {
    return rejectWithValue(error.message || 'Network error');
  }
});

export const deleteSparePart = createAsyncThunk('sparePart/deleteSparePart', async (id: string) => {
  await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://water-backend-1-93oe.onrender.com'}/spare-parts/${id}`, {
    method: 'DELETE',
  });
  return id;
});

const sparePartSlice = createSlice({
  name: 'sparePart',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSpareParts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchSpareParts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchSpareParts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || null;
      })
      .addCase(createSparePart.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteSparePart.fulfilled, (state, action) => {
        state.items = state.items.filter((item: any) => item._id !== action.payload);
      });
  },
});

export default sparePartSlice.reducer;
