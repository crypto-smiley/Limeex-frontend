import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { API_BASE } from "../api/client";
import { setOrderbook } from "../store/orderbookSlice";
import { RootState } from "../store";

export default function OrderBook() {
  const { symbol, bids, asks } = useSelector((s: RootState) => s.orderbook);
  const dispatch = useDispatch();
  useEffect(() => {
    const ws = new WebSocket(API_BASE.replace("http", "ws") + `/ws/orderbook?symbol=${symbol}`);
    ws.onmessage = (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.type === "orderbook") {
        dispatch(setOrderbook({ bids: msg.data.bids, asks: msg.data.asks }));
      }
    };
    return () => ws.close();
  }, [dispatch, symbol]);

  return (
    <div className="grid grid-cols-2 gap-4">
      <div>
        <div className="font-bold">Bids</div>
        <div className="space-y-1">
          {bids.slice(0, 10).map((l, i) => (
            <div className="flex justify-between bg-green-950 px-2 py-1 rounded" key={i}>
              <div>{l.price.toFixed(2)}</div>
              <div>{l.quantity.toFixed(6)}</div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="font-bold">Asks</div>
        <div className="space-y-1">
          {asks.slice(0, 10).map((l, i) => (
            <div className="flex justify-between bg-red-950 px-2 py-1 rounded" key={i}>
              <div>{l.price.toFixed(2)}</div>
              <div>{l.quantity.toFixed(6)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
