import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import "./App.css";

export default function App() {
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const [spendPercent, setSpendPercent] = useState(50);
  const [savePercent, setSavePercent] = useState(30);
  const [charityPercent, setCharityPercent] = useState(20);

  const totalPercent =
    Number(spendPercent) +
    Number(savePercent) +
    Number(charityPercent);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("history")) || [];
    setHistory(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("history", JSON.stringify(history));
  }, [history]);

  const handleSplit = () => {
    const total = parseFloat(amount);

    if (!amount || total <= 0) {
      Swal.fire("Error 😭", "Enter valid amount!", "error");
      return;
    }

    if (totalPercent !== 100) {
      Swal.fire("Oops ⚠️", "Percent must be 100%", "warning");
      return;
    }

    const data = {
      spend: (total * spendPercent) / 100,
      save: (total * savePercent) / 100,
      charity: (total * charityPercent) / 100,
    };

    setResult(data);

    const newHistory = [
      { amount, ...data },
      ...history.slice(0, 2),
    ];
    setHistory(newHistory);
  };

  const handleReset = () => {
    Swal.fire({
      title: "Reset?",
      text: "Clear all data?",
      icon: "warning",
      showCancelButton: true,
    }).then((res) => {
      if (res.isConfirmed) {
        setAmount("");
        setResult(null);
      }
    });
  };

  const handleCopy = () => {
    if (!result) return;

    const text = `Eidi Split 💸
Spend: Rs ${result.spend.toFixed(0)}
Save: Rs ${result.save.toFixed(0)}
Charity: Rs ${result.charity.toFixed(0)}`;

    navigator.clipboard.writeText(text);
    Swal.fire("Copied 😎", "Result copied!", "success");
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 
    bg-linear-to-br from-pink-200 via-purple-200 to-violet-300">

      <div className="w-full max-w-md bg-white/40 backdrop-blur-lg 
      rounded-2xl shadow-xl p-6 text-center">

        <h1 className="text-2xl font-bold text-purple-700 mb-3">
          💸 Eidi Splitter
        </h1>

        <div className="flex gap-2 justify-center mb-3">
          {[1000, 5000, 10000].map((val) => (
            <button
              key={val}
              onClick={() => setAmount(val)}
              className="bg-purple-300 px-3 py-1 rounded"
            >
              {val}
            </button>
          ))}
        </div>

        <input
          type="number"
          placeholder="Enter amount..."
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-3 rounded-lg mb-3 border outline-none"
        />

        <div className="text-left text-sm">
          <p>🛍️ Spend: {spendPercent}%</p>
          <input type="range" value={spendPercent}
            onChange={(e) => setSpendPercent(e.target.value)}
            className="w-full" />

          <p>💰 Save: {savePercent}%</p>
          <input type="range" value={savePercent}
            onChange={(e) => setSavePercent(e.target.value)}
            className="w-full" />

          <p>🤲 Charity: {charityPercent}%</p>
          <input type="range" value={charityPercent}
            onChange={(e) => setCharityPercent(e.target.value)}
            className="w-full" />
        </div>

        {totalPercent !== 100 && (
          <p className="text-red-500 text-sm mt-2">
            Total must be 100% (Now: {totalPercent}%)
          </p>
        )}

        <div className="flex gap-2 justify-center mt-4 flex-wrap">
          <button onClick={handleSplit}
            className="bg-purple-500 text-white px-4 py-2 rounded-lg">
            Calculate
          </button>

          <button onClick={handleReset}
            className="bg-pink-400 text-white px-4 py-2 rounded-lg">
            Reset
          </button>

          <button onClick={handleCopy}
            className="bg-green-500 text-white px-4 py-2 rounded-lg">
            Copy
          </button>
        </div>

        {result && (
          <div className="mt-5 bg-white/70 rounded-xl p-4">

            <p>🛍️ Rs {result.spend.toFixed(0)}</p>
            <p>💰 Rs {result.save.toFixed(0)}</p>
            <p>🤲 Rs {result.charity.toFixed(0)}</p>

          </div>
        )}

        {history.length > 0 && (
          <div className="mt-4 text-left">
            <h3 className="font-semibold mb-1">Recent</h3>
            {history.map((h, i) => (
              <p key={i} className="text-sm">
                Rs {h.amount} → {h.spend.toFixed(0)} / {h.save.toFixed(0)} / {h.charity.toFixed(0)}
              </p>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}