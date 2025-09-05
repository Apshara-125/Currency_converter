import { useState, useEffect } from "react";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("INR");
  const [result, setResult] = useState(null);

  const [currencies, setCurrencies] = useState([]);

  // ✅ Fetch available currencies from Frankfurter API
  useEffect(() => {
    fetch("https://api.frankfurter.app/currencies")
      .then(res => res.json())
      .then(data => setCurrencies(Object.keys(data)))
      .catch(err => console.error("Error fetching currencies:", err));
  }, []);

  const convert = () => {
    if (from === to) {
      setResult(amount);
      return;
    }

    fetch(`https://api.frankfurter.app/latest?amount=${amount}&from=${from}&to=${to}`)
      .then(res => res.json())
      .then(data => setResult(data.rates[to]))
      .catch(err => console.error("Error converting:", err));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Currency Converter</h1>

      <input
        type="number"
        value={amount}
        onChange={e => setAmount(e.target.value)}
        style={{ marginRight: "10px" }}
      />

      <select value={from} onChange={e => setFrom(e.target.value)}>
        {currencies.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <span style={{ margin: "0 10px" }}>to</span>

      <select value={to} onChange={e => setTo(e.target.value)}>
        {currencies.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <button onClick={convert} style={{ marginLeft: "10px" }}>Convert</button>

      {result !== null && (
        <h2 style={{ marginTop: "20px" }}>
          {amount} {from} = {result.toFixed(2)} {to}
        </h2>
      )}
    </div>
  );
}

export default App;
