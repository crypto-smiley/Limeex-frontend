import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { placeOrder } from "../api/client";
import { fetchBalances } from "../store/balancesSlice";

export default function TradeForm() {
  const wallet = useSelector((s: RootState) => s.wallet);
  const { symbol } = useSelector((s: RootState) => s.orderbook);
  const [side, setSide] = useState<"buy"|"sell">("buy");
  const [type, setType] = useState<"limit"|"market">("limit");
  const [price, setPrice] = useState<number>(0);
  const [qty, setQty] = useState<number>(0.001);
  const dispatch = useDispatch();

  async function submit() {
    if (!wallet.address) { alert("Connect wallet"); return;}
    const payload: any = { symbol, side, type, quantity: qty, user_address: wallet.address };
    if (type === "limit") payload.price = price;
    const res = await placeOrder(payload);
    // @ts-ignore
    dispatch(fetchBalances(wallet.address));
    console.log("Order result", res);
  }

  return (
    <div className="p-3 bg-slate-800 rounded space-y-2">
      <div className="font-bold">Trade</div>
      <div className="flex gap-2">
        <select className="bg-slate-900 px-2 py-1 rounded" value={side} onChange={e => setSide(e.target.value as any)}>
          <option value="buy">Buy</option>
          <option value="sell">Sell</option>
        </select>
        <select className="bg-slate-900 px-2 py-1 rounded" value={type} onChange={e => setType(e.target.value as any)}>
          <option value="limit">Limit</option>
          <option value="market">Market</option>
        </select>
      </div>
      {type === "limit" && (
        <input className="bg-slate-900 px-2 py-1 rounded w-full" placeholder="Price" type="number" value={price} onChange={e => setPrice(Number(e.target.value))}/>
      )}
      <input className="bg-slate-900 px-2 py-1 rounded w-full" placeholder="Quantity" type="number" value={qty} onChange={e => setQty(Number(e.target.value))}/>
      <button className={`px-3 py-2 rounded ${side==="buy"?"bg-green-700":"bg-red-700"}`} onClick={submit}>
        {side.toUpperCase()} {symbol}
      </button>
    </div>
  );
}