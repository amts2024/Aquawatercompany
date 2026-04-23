import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

interface EnquiryState {
  items: any[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

const initialState: EnquiryState = {
  items: [],
  status: 'idle',
  error: null,
};

export const fetchEnquiries = createAsyncThunk('enquiry/fetchEnquiries', async () => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://water-backend-1-93oe.onrender.com'}/enquiry`);
  return response.json();
});

export const createEnquiry = createAsyncThunk('enquiry/createEnquiry', async (enquiryData: any) => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://water-backend-1-93oe.onrender.com'}/enquiry`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(enquiryData),
  });
  return response.json();
});

export const deleteEnquiry = createAsyncThunk('enquiry/deleteEnquiry', async (id: string) => {
  await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://water-backend-1-93oe.onrender.com'}/enquiry/${id}`, {
    method: 'DELETE',
  });
  return id;
});

const enquirySlice = createSlice({
  name: 'enquiry',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEnquiries.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchEnquiries.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchEnquiries.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || null;
      })
      .addCase(createEnquiry.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(deleteEnquiry.fulfilled, (state, action) => {
        state.items = state.items.filter((item: any) => item._id !== action.payload);
      });
  },
});

export default enquirySlice.reducer;
