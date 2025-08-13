import { createSlice, PayloadAction } from "@reduxjs/toolkit";
type MarketState = { bid?: number; ask?: number };
const initialState: MarketState = {};
const slice = createSlice({
  name: "market",
  initialState,
  reducers: {
    setTicker(state, action: PayloadAction<{ bid: number; ask: number }>) {
      state.bid = action.payload.bid; state.ask = action.payload.ask;
    }
  }
});
export const { setTicker } = slice.actions;
export default slice.reducer;