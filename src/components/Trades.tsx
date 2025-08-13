import { useEffect, useState } from "react";
import { getTrades } from "../api/client";
import { useSelector } from "react-redux";
import { RootState } from "../store";

export default function Trades() {
  const { symbol } = useSelector((s: RootState) => s.orderbook);
  const [trades, setTrades] = useState<any[]>([]);
  useEffect(() => {
    let cancel = false;
    const load = async () => {
      const data = await getTrades(symbol);
      if (!cancel) setTrades(data);
    };
    load();
    const id = setInterval(load, 1000);
    return () => { cancel = true; clearInterval(id); };
  }, [symbol]);
  return (
    <div>
      <div className="font-bold mb-2">Recent Trades</div>
      <div className="space-y-1">
        {trades.slice(0, 20).map(t => (
          <div key={t.id} className="flex justify-between bg-slate-800 px-2 py-1 rounded">
            <div>{t.price.toFixed(2)}</div>
            <div>{t.quantity.toFixed(6)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
