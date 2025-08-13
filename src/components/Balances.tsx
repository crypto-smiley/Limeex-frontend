import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { fetchBalances } from "../store/balancesSlice";
import { deposit } from "../api/client";
import { ethers } from "ethers";

export default function Balances() {
  const dispatch = useDispatch();
  const wallet = useSelector((s: RootState) => s.wallet);
  const balances = useSelector((s: RootState) => s.balances.balances);
  const [asset, setAsset] = useState("USDT");
  const [amount, setAmount] = useState(10000);

  useEffect(() => {
    if (wallet.address) {
      // @ts-ignore
      dispatch(fetchBalances(wallet.address));
    }
  }, [wallet.address, dispatch]);

  async function fund() {
    if (!wallet.address || !window.ethereum) return;
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const message = `Deposit ${amount} ${asset} to simulator at ${Date.now()}`;
    const signature = await signer.signMessage(message);
    await deposit(wallet.address, asset, amount, message, signature);
    // @ts-ignore
    dispatch(fetchBalances(wallet.address));
  }

  return (
    <div className="p-3 bg-slate-800 rounded">
      <div className="font-bold mb-2">Balances</div>
      <div className="space-y-1 mb-3">
        {balances.map(b => (
          <div key={b.asset} className="flex justify-between">
            <div>{b.asset}</div>
            <div>{b.free} free / {b.locked} locked</div>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input className="bg-slate-900 px-2 py-1 rounded w-24" value={asset} onChange={e => setAsset(e.target.value.toUpperCase())}/>
        <input className="bg-slate-900 px-2 py-1 rounded w-24" type="number" value={amount} onChange={e => setAmount(Number(e.target.value))}/>
        <button className="px-3 py-1 bg-indigo-600 rounded text-sm" onClick={fund}>Fund Simulator</button>
      </div>
    </div>
  );
}
