
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Level = { price: number; quantity: number };
type OrderbookState = {
  symbol: string;
  bids: Level[];
  asks: Level[];
};
const initialState: OrderbookState = { symbol: "ETHUSDT", bids: [], asks: [] };

const slice = createSlice({
  name: "orderbook",
  initialState,
  reducers: {
    setSymbol(state, action: PayloadAction<string>) { state.symbol = action.payload; },
    setOrderbook(state, action: PayloadAction<{ bids: Level[]; asks: Level[] }>) {
      state.bids = action.payload.bids; state.asks = action.payload.asks;
    }
  }
});
export const { setSymbol, setOrderbook } = slice.actions;
export default slice.reducer;