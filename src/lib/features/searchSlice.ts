import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface IInitialState {
  value: string;
}
const initialState: IInitialState = {
  value: "",
};

export const searchSlice = createSlice({
  name: "searchSlice",
  reducers: {
    change: (state, { payload }: PayloadAction<string>) => {
      state.value = payload;
      console.log(state);
    },
  },
  initialState,
});

export const { change } = searchSlice.actions;
export default searchSlice.reducer;
