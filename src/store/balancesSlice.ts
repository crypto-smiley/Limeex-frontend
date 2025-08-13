import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getBalances } from "../api/client";
type AssetBal = { asset: string; free: number; locked: number };
type BalState = { address?: string; balances: AssetBal[] };
const initialState: BalState = { balances: [] };
export const fetchBalances = createAsyncThunk("balances/fetch", async (address: string) => {
  const data = await getBalances(address);
  return data.balances as AssetBal[];
});
const slice = createSlice({
  name: "balances",
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchBalances.fulfilled, (state, action) => { state.balances = action.payload; });
  }
});
export default slice.reducer;