import React, { useState } from "react";
import axios from "axios";

function Recommendation() {
  const [ram, setRam] = useState(8);
  const [storage, setStorage] = useState(128);
  const [maxPrice, setMaxPrice] = useState(50000);
  const [cameraMp, setCameraMp] = useState(12);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRecommendations = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await axios.get("http://127.0.0.1:8000/recommend", {
        params: {
          ram_gb: Number(ram),
          storage_gb: Number(storage),
          max_price: Number(maxPrice),
          min_camera_mp: Number(cameraMp),
          limit: 4
        }
      });
      setRecommendations(response.data.recommendations || []);
    } catch (err) {
      setError("Backend connectivity error. Check backend server.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "650px", margin: "20px auto", padding: "15px", fontFamily: "sans-serif" }}>
      <h2 style={{ fontSize: "1.3rem", color: "#222", textAlign: "center", marginBottom: "15px" }}>
        📱 Smart Smartphone Recommendation Engine
      </h2>

      <form onSubmit={fetchRecommendations} style={{ background: "#ffffff", padding: "15px", borderRadius: "10px", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", color: "#333" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "10px" }}>
          <div>
            <label style={{ fontSize: "0.85rem", fontWeight: "bold" }}>RAM (GB):</label>
            <input type="number" value={ram} onChange={(e) => setRam(e.target.value)} style={{ width: "100%", padding: "6px", borderRadius: "5px", border: "1px solid #ccc", marginTop: "4px" }} />
          </div>
          <div>
            <label style={{ fontSize: "0.85rem", fontWeight: "bold" }}>Storage (GB):</label>
            <input type="number" value={storage} onChange={(e) => setStorage(e.target.value)} style={{ width: "100%", padding: "6px", borderRadius: "5px", border: "1px solid #ccc", marginTop: "4px" }} />
          </div>
          <div>
            <label style={{ fontSize: "0.85rem", fontWeight: "bold" }}>Max Price:</label>
            <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} style={{ width: "100%", padding: "6px", borderRadius: "5px", border: "1px solid #ccc", marginTop: "4px" }} />
          </div>
          <div>
            <label style={{ fontSize: "0.85rem", fontWeight: "bold" }}>Min Camera (MP):</label>
            <input type="number" value={cameraMp} onChange={(e) => setCameraMp(e.target.value)} style={{ width: "100%", padding: "6px", borderRadius: "5px", border: "1px solid #ccc", marginTop: "4px" }} />
          </div>
        </div>

        <button type="submit" style={{ width: "100%", background: "#007BFF", color: "white", padding: "10px", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>
          {loading ? "Searching..." : "Get Recommendations"}
        </button>
      </form>

      {error && <p style={{ color: "red", marginTop: "10px", textAlign: "center" }}>{error}</p>}

      <div style={{ marginTop: "20px" }}>
        {recommendations.length > 0 && (
          <h3 style={{ fontSize: "1.1rem", color: "#333", marginBottom: "10px" }}>
            Recommended Phones ({recommendations.length}):
          </h3>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {recommendations.map((phone, index) => (
            <div key={index} style={{ border: "1px solid #e0e0e0", padding: "12px", borderRadius: "8px", background: "#ffffff", boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}>
              <h4 style={{ color: "#007BFF", margin: "0 0 6px 0", fontSize: "1rem" }}>{phone.Model}</h4>
              <p style={{ margin: "3px 0", fontSize: "0.85rem" }}><strong>Price:</strong> {phone.Price}</p>
              <p style={{ margin: "3px 0", fontSize: "0.85rem" }}><strong>RAM/Storage:</strong> {phone.RAM} | {phone.Internal_Storage || phone.Storage}</p>
              <p style={{ margin: "3px 0", fontSize: "0.85rem" }}><strong>Camera:</strong> {phone.Camera}</p>
              <p style={{ margin: "3px 0", fontSize: "0.85rem" }}><strong>Processor:</strong> {phone.Processor}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Recommendation;
