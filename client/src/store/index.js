import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice.js';
import analyticsReducer from './analyticsSlice.js';
import themeReducer from './themeSlice.js';

const store = configureStore({
  reducer: {
    auth: authReducer,
    analytics: analyticsReducer,
    theme: themeReducer,
  },
});

export default store;
