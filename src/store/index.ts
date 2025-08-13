import { configureStore } from "@reduxjs/toolkit";
import walletReducer from "./walletSlice";
import orderbookReducer from "./orderbookSlice";
import marketReducer from "./marketSlice";
import balancesReducer from "./balancesSlice";
export const store = configureStore({
  reducer: { wallet: walletReducer, orderbook: orderbookReducer, market: marketReducer, balances: balancesReducer }
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
