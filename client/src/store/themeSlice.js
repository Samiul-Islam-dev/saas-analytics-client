import { createSlice } from '@reduxjs/toolkit';

const readMode = () => {
  try {
    return localStorage.getItem('theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
};

const themeSlice = createSlice({
  name: 'theme',
  initialState: { mode: readMode() },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('theme', state.mode);
      } catch {}
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
