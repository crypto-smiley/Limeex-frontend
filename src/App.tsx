import ConnectWalletButton from "./components/ConnectWalletButton";
import MarketTicker from "./components/MarketTicker";
import OrderBook from "./components/OrderBook";
import Trades from "./components/Trades";
import Balances from "./components/Balances";
import TradeForm from "./components/TradeForm";

export default function App() {
  return (
    <div className="max-w-5xl mx-auto p-4 space-y-4">
      <div className="flex justify-between items-center">
        <div className="text-2xl font-bold">Limeex Hybrid CEX+DEX Simulator</div>
        <ConnectWalletButton/>
      </div>
      <MarketTicker/>
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 space-y-4">
          <OrderBook/>
          <Trades/>
        </div>
        <div className="col-span-1 space-y-4">
          <Balances/>
          <TradeForm/>
        </div>
      </div>
    </div>
  );
}
