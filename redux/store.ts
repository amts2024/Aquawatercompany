import { configureStore } from '@reduxjs/toolkit';
import enquiryReducer from './slices/enquirySlice';
import productReducer from './slices/productSlice';
import sparePartReducer from './slices/sparePartSlice';
import categoryReducer from './slices/categorySlice';

export const store = configureStore({
  reducer: {
    enquiry: enquiryReducer,
    product: productReducer,
    sparePart: sparePartReducer,
    category: categoryReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
