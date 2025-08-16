import { configureStore } from "@reduxjs/toolkit";
import search from "./features/searchSlice";

export const store = configureStore({
  reducer: {
    search,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type ApiDispatch = typeof store.dispatch;
