import { useState } from "react";
import axios from "axios";

export default function Home() {

  const [data, setData] = useState(null);

  const search = async () => {
    const res = await axios.post(
      "https://your-backend.onrender.com/search",
      {
        source: "Kanpur",
        destination: "Delhi",
        date: "2026-02-20"
      }
    );
    setData(res.data);
  };

  return (
    <div style={{padding:50}}>
      <h1>Smart Travel Planner</h1>
      <button onClick={search}>Search</button>

      {data && (
        <div>
          <h2>Best Option:</h2>
          <p>{data.best_option.mode} - ₹{data.best_option.price}</p>

          <h3>Predicted Price:</h3>
          <p>₹{data.ml_prediction.predicted_price}</p>
        </div>
      )}
    </div>
  );
}
