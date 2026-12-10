import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { addFoodTrack, formatTrackDate, getCurrentUser, getFoods } from "../api";

export default function LogFood() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = getCurrentUser();
  const preselected = location.state?.food || null;

  const [foods, setFoods] = useState([]);
  const [selectedFoodId, setSelectedFoodId] = useState(preselected?._id || "");
  const [quantity, setQuantity] = useState(1);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    getFoods()
      .then((data) => {
        const list = Array.isArray(data) ? data : [];
        setFoods(list);
        if (!selectedFoodId && list.length > 0) {
          setSelectedFoodId(list[0]._id);
        }
      })
      .catch((err) => setError(err.message || "Unable to fetch foods"));
  }, []);

  const selectedFood = useMemo(
    () => foods.find((f) => f._id === selectedFoodId) || preselected,
    [foods, selectedFoodId, preselected]
  );

  const qtyNum = Math.max(0.1, Number(quantity) || 0);

  const scaled = useMemo(() => {
    if (!selectedFood) return { calories: 0, protein: 0, carbs: 0, fats: 0 };
    return {
      calories: Math.round(selectedFood.calories * qtyNum),
      protein: (selectedFood.protein * qtyNum).toFixed(1),
      carbs: (selectedFood.carbs * qtyNum).toFixed(1),
      fats: (selectedFood.fats * qtyNum).toFixed(1),
    };
  }, [selectedFood, qtyNum]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFoodId || !user?._id) {
      setError("Please select a food item.");
      return;
    }
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      await addFoodTrack({
        userId: user._id,
        foodId: selectedFoodId,
        quantity: Number(quantity),
        date: formatTrackDate(date),
      });
      setSuccess("Meal logged to your daily track!");
    } catch (err) {
      setError(err.message || "Failed to log meal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section className="editorial-hero" style={{ paddingBottom: 42 }}>
        <div className="hero-inner">
          <div>
            <div className="hero-kicker">
              <span className="hero-kicker-dot" />
              <span>Meal Telemetry</span>
            </div>
            <h1 className="hero-title">
              Log Your <span className="serif-italic">Daily</span> Intake
            </h1>
            <p className="hero-subtitle">
              Choose a food item, dial in your serving multiplier, and watch your live macro impact before saving to your track.
            </p>
          </div>

          <div className="hero-telemetry-card">
            <div className="telemetry-header">
              <span style={{ fontWeight: 700 }}>Live Portion Preview</span>
              <span className="telemetry-badge">{qtyNum}x Serving</span>
            </div>
            <div className="telemetry-grid">
              <div className="telemetry-stat">
                <div className="telemetry-stat-label">Calories</div>
                <div className="telemetry-stat-value">{scaled.calories} kcal</div>
              </div>
              <div className="telemetry-stat">
                <div className="telemetry-stat-label">Protein</div>
                <div className="telemetry-stat-value">{scaled.protein} g</div>
              </div>
              <div className="telemetry-stat">
                <div className="telemetry-stat-label">Carbs</div>
                <div className="telemetry-stat-value">{scaled.carbs} g</div>
              </div>
              <div className="telemetry-stat">
                <div className="telemetry-stat-label">Fats</div>
                <div className="telemetry-stat-value">{scaled.fats} g</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="light-editorial">
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="panel-card">
            <div className="section-eyebrow">Track Entry</div>
            <h2 className="section-title" style={{ marginBottom: 18 }}>
              Record <span className="serif-italic">Meal</span>
            </h2>

            <form className="form-stack" onSubmit={handleSubmit}>
              {error && <div className="alert-banner error">{error}</div>}
              {success && (
                <div className="alert-banner success" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
                  <span>{success}</span>
                  <button type="button" className="btn-dark-solid" onClick={() => navigate("/my-track")}>
                    View My Track
                  </button>
                </div>
              )}

              <div className="field-group">
                <label htmlFor="log-food-select">Select Food</label>
                <select
                  id="log-food-select"
                  className="field-input"
                  value={selectedFoodId}
                  onChange={(e) => setSelectedFoodId(e.target.value)}
                  required
                >
                  {foods.map((f) => (
                    <option key={f._id} value={f._id}>
                      {f.name} ({f.calories} kcal / {f.servingSize} {f.servingUnit})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-grid-2">
                <div className="field-group">
                  <label htmlFor="log-qty">Servings (Quantity Multiplier)</label>
                  <input
                    id="log-qty"
                    type="number"
                    min="0.25"
                    step="0.25"
                    required
                    className="field-input"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="log-date">Date</label>
                  <input
                    id="log-date"
                    type="date"
                    required
                    className="field-input"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
                <button type="submit" className="btn-gradient" disabled={loading} style={{ paddingInline: 26, paddingBlock: 13 }}>
                  {loading ? "Saving..." : "Save to My Track"}
                </button>
                <button type="button" className="btn-soft-light" style={{ flex: "0 0 auto", paddingInline: 20 }} onClick={() => navigate("/foods")}>
                  Back to Foods
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
