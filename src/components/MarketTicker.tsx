import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_BASE } from "../api/client";
import { setTicker } from "../store/marketSlice";
import { RootState } from "../store";

export default function MarketTicker() {
  const dispatch = useDispatch();
  const { bid, ask } = useSelector((s: RootState) => s.market);
  useEffect(() => {
    const ws = new WebSocket(API_BASE.replace("http", "ws") + "/ws/market");
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.type === "ticker") {
        dispatch(setTicker({ bid: msg.data.bid, ask: msg.data.ask }));
      }
    };
    return () => ws.close();
  }, [dispatch]);

  return (
    <div className="p-3 bg-slate-800 rounded flex gap-4">
      <div>Bid: {bid?.toFixed(2)}</div>
      <div>Ask: {ask?.toFixed(2)}</div>
    </div>
  );
}
