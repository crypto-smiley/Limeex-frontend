import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { setWallet, disconnect } from "../store/walletSlice";
import { ethers } from "ethers";

export default function ConnectWalletButton() {
  const wallet = useSelector((s: RootState) => s.wallet);
  const dispatch = useDispatch();

  async function connect() {
    if (!window.ethereum) {
      alert("Install MetaMask");
      return;
    }
    const provider = new ethers.BrowserProvider(window.ethereum);
    const accounts = await provider.send("eth_requestAccounts", []);
    const network = await provider.getNetwork();
    dispatch(setWallet({ address: accounts[0], chainId: Number(network.chainId) }));
  }

  if (wallet.connected) {
    const short = wallet.address?.slice(0, 6) + "..." + wallet.address?.slice(-4);
    return (
      <button className="px-3 py-2 bg-green-600 rounded" onClick={() => dispatch(disconnect())}>
        {short} (disconnect)
      </button>
    );
  }
  return (
    <button className="px-3 py-2 bg-blue-600 rounded" onClick={connect}>
      Connect Wallet
    </button>
  );
}

declare global {
  interface Window { ethereum?: any; }
}
