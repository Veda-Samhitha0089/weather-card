import React, { useState, useEffect } from "react";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({ city: "", country: "", unit: "°C", temp: "", feels: "", cond: "", hum: "", wind: "" });
  const [cards, setCards] = useState(() => JSON.parse(localStorage.getItem("weatherCards")) || []);
  const [error, setError] = useState("");

  useEffect(() => localStorage.setItem("weatherCards", JSON.stringify(cards)), [cards]);

  const icons = { rain: "🌧️", sunny: "☀️", clear: "☀️", haze: "🌫️", fog: "🌫️", cloudy: "☁️", snow: "❄️" };

  const addCard = () => {
    if (!form.city.trim()) return setError("City is required!");
    if (form.hum && isNaN(form.hum)) return setError("Humidity must be a number");
    const newCard = { ...form, id: Date.now(), time: Date.now() };
    setCards([newCard, ...cards]);
    setForm({ city: "", country: "", unit: "°C", temp: "", feels: "", cond: "", hum: "", wind: "" });
    setError("");
  };

  const clearAll = () => window.confirm("Clear all cards?") && setCards([]);
  const removeCard = (id) => setCards(cards.filter((c) => c.id !== id));

  const minsAgo = (t) => Math.floor((Date.now() - t) / 60000);

  return (
    <div className="container">
      <h1>Weather Cards</h1>
      <div className="form">
        {["city","country","unit","temp","feels","cond","hum","wind"].map((f) => (
          <input key={f} placeholder={f[0].toUpperCase()+f.slice(1)} value={form[f]} onChange={e=>setForm({...form,[f]:e.target.value})}/>
        ))}
        <button onClick={addCard}>Add</button>
        <button onClick={clearAll}>Clear All</button>
        {error && <p className="error">{error}</p>}
      </div>

      {!cards.length ? (
        <div className="empty">No cards yet. Add a city to get started!</div>
      ) : (
        <div className="grid">
          {cards.map((c) => (
            <div className="card" key={c.id}>
              <button className="del" onClick={() => removeCard(c.id)}>×</button>
              <h2>{c.city}, {c.country}</h2>
              <h1>{c.temp ? `${Math.round(c.temp)}${c.unit}` : "--"}</h1>
              <p>{icons[c.cond?.toLowerCase()] || "☀️"} {c.cond || "Clear"}</p>
              <small>Feels like {c.feels} | Humidity {c.hum}% | Wind {c.wind}</small>
              <p className="time">{minsAgo(c.time)} min ago</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
