import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface heroInterface {
  id: number;
  title: string;
  boldTitle: string;
  dis: string;
  videoButtonUrl: string;
}

const initialState: heroInterface[] = [];

const HeroSlice = createSlice({
  name: "hero",
  initialState,
  reducers: {
    createUser(state, action: PayloadAction<heroInterface>) {
      state.push(action.payload);
    },

    updateUser(state, action: PayloadAction<heroInterface>) {
      const index = state.findIndex((user) => user.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },

  },
});

export const { createUser } = HeroSlice.actions;

export default HeroSlice.reducer;
