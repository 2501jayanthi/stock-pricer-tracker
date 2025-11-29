import { useState, useEffect } from "react";

function StockPrice({ ticker = "" }) {
  const [price, setPrice] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStockPrice = async () => {
      try {
        setLoading(true);

        const apiKey = "d4gjjj9r01qm5b35tlpgd4gjjj9r01qm5b35tlq0"; // ← Replace this
        const response = await fetch(
          `https://finnhub.io/api/v1/quote?symbol=${ticker}&token=${apiKey}`
        );

        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

        const data = await response.json();
        console.log("Finnhub:", data);

        if (data.c) {
          setPrice(data.c.toFixed(2));
          setError(null);
        } else {
          setError("No data available.");
          setPrice(null);
        }
      } catch (e) {
        setError(`Error: ${e.message}`);
        setPrice(null);
      } finally {
        setLoading(false);
      }
    };

    fetchStockPrice();
  }, [ticker]);

  return (
    <div className="w-60 p-5 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
      <h3 className="text-2xl font-bold text-gray-800 tracking-tight">
        {ticker}
      </h3>

      {loading && (
        <div className="flex items-center gap-3 mt-4">
          <span className="inline-block w-5 h-5 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></span>
          <p className="text-blue-500 font-medium">Loading...</p>
        </div>
      )}

      {error && (
        <p className="mt-4 text-red-500 font-semibold">{error}</p>
      )}

      {!loading && !error && price && (
        <p className="text-4xl font-extrabold text-green-600 mt-4">
          ${price}
        </p>
      )}
    </div>
  );
}

function App() {
  const [tickers, setTickers] = useState(["NVDA", "MSFT", "GOOGL"]);
  const [input, setInput] = useState("");

  const addTicker = () => {
    const value = input.trim().toUpperCase();
    if (value && !tickers.includes(value)) {
      setTickers([...tickers, value]);
      setInput("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-100 flex flex-col items-center py-14 px-4">
      <h1 className="text-5xl font-extrabold mb-10 text-gray-900 tracking-tight drop-shadow-sm">
        📈 Stock Price Tracker
      </h1>

      {/* Input Section */}
      <div className="flex mb-10 w-full max-w-md shadow-lg rounded-xl overflow-hidden">
        <input
          className="border border-gray-200 rounded-l-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full text-lg"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add ticker (e.g. AAPL)"
        />
        <button
          className="bg-indigo-600 text-white px-6 py-3 font-semibold hover:bg-indigo-700 transition-all duration-150"
          onClick={addTicker}
        >
          Add
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {tickers.map((ticker) => (
          <StockPrice key={ticker} ticker={ticker} />
        ))}
      </div>
    </div>
  );
}

export default App;
