import { configureStore } from '@reduxjs/toolkit'
import pasteReducer from './pasteSlice'   // ✅ correct path

export const store = configureStore({
  reducer: {
    paste: pasteReducer,
  },
});
