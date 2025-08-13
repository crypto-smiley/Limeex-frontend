import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type WalletState = {
  address?: string;
  chainId?: number;
  connected: boolean;
};
const initialState: WalletState = { connected: false };

const slice = createSlice({
  name: "wallet",
  initialState,
  reducers: {
    setWallet(state, action: PayloadAction<{ address: string; chainId: number }>) {
      state.address = action.payload.address;
      state.chainId = action.payload.chainId;
      state.connected = true;
    },
    disconnect(state) {
      state.connected = false;
      state.address = undefined;
      state.chainId = undefined;
    }
  }
});
export const { setWallet, disconnect } = slice.actions;
export default slice.reducer;
