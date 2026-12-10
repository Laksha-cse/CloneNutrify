import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, getMyTrack, getMyTrackByDate } from "../api";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80";

export default function MyTrack() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [showAll, setShowAll] = useState(false);
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user?._id) return;
    let active = true;
    setLoading(true);
    setError("");

    const req = showAll ? getMyTrack(user._id) : getMyTrackByDate(user._id, date);
    req
      .then((data) => {
        if (!active) return;
        setTracks(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || "Failed to load nutrition track");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user?._id, date, showAll]);

  const totals = useMemo(() => {
    return tracks.reduce(
      (acc, item) => {
        const food = item.foodId || {};
        const q = Number(item.quantity || 1);
        acc.calories += Number(food.calories || 0) * q;
        acc.protein += Number(food.protein || 0) * q;
        acc.carbs += Number(food.carbs || 0) * q;
        acc.fats += Number(food.fats || 0) * q;
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fats: 0 }
    );
  }, [tracks]);

  return (
    <>
      <section className="editorial-hero" style={{ paddingBottom: 44 }}>
        <div className="hero-inner">
          <div>
            <div className="hero-kicker">
              <span className="hero-kicker-dot" />
              <span>Personal Intake Analytics</span>
            </div>
            <h1 className="hero-title">
              Your <span className="serif-italic">Daily</span>
              <br />
              Nutrition Track
            </h1>
            <p className="hero-subtitle">
              Monitor your caloric balance and macronutrient totals across every meal you log.
            </p>
            <div className="hero-actions">
              <button type="button" className="btn-gradient" onClick={() => navigate("/log-food")}>
                + Log Another Meal
              </button>
              <button type="button" className="btn-outline-dark" onClick={() => setShowAll((prev) => !prev)}>
                {showAll ? "Filter by Date" : "Show All History"}
              </button>
            </div>
          </div>

          <div className="hero-telemetry-card">
            <div className="telemetry-header">
              <span style={{ fontWeight: 700 }}>{showAll ? "All-Time Totals" : `Totals · ${date}`}</span>
              <span className="telemetry-badge">{tracks.length} Logs</span>
            </div>
            <div className="telemetry-grid">
              <div className="telemetry-stat">
                <div className="telemetry-stat-label">Calories</div>
                <div className="telemetry-stat-value">{Math.round(totals.calories)} kcal</div>
              </div>
              <div className="telemetry-stat">
                <div className="telemetry-stat-label">Protein</div>
                <div className="telemetry-stat-value">{totals.protein.toFixed(1)} g</div>
              </div>
              <div className="telemetry-stat">
                <div className="telemetry-stat-label">Carbs</div>
                <div className="telemetry-stat-value">{totals.carbs.toFixed(1)} g</div>
              </div>
              <div className="telemetry-stat">
                <div className="telemetry-stat-label">Fats</div>
                <div className="telemetry-stat-value">{totals.fats.toFixed(1)} g</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="light-editorial">
        <div className="container">
          <div className="section-header-row">
            <div>
              <div className="section-eyebrow">Meal Timeline</div>
              <h2 className="section-title">
                Logged <span className="serif-italic">Entries</span>
              </h2>
            </div>

            {!showAll && (
              <div className="field-group" style={{ minWidth: 200 }}>
                <label htmlFor="track-date">Select Date</label>
                <input
                  id="track-date"
                  type="date"
                  className="field-input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            )}
          </div>

          {error && <div className="alert-banner error" style={{ marginBottom: 18 }}>{error}</div>}

          {loading ? (
            <div className="panel-card">Loading your meal timeline...</div>
          ) : tracks.length === 0 ? (
            <div className="panel-card">
              <h3>No meals logged {showAll ? "yet" : `for ${date}`}</h3>
              <p style={{ color: "#5b5b66", marginTop: 6, marginBottom: 16 }}>
                Start by logging a meal from your food catalog.
              </p>
              <button type="button" className="btn-gradient" onClick={() => navigate("/log-food")}>
                + Log First Meal
              </button>
            </div>
          ) : (
            <div className="panel-card">
              <div className="track-list">
                {tracks.map((entry) => {
                  const food = entry.foodId || {};
                  const q = Number(entry.quantity || 1);
                  return (
                    <div key={entry._id} className="track-item">
                      <div className="track-item-left">
                        <img
                          className="track-thumb"
                          src={food.image || FALLBACK_IMAGE}
                          alt={food.name || "Food"}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                        />
                        <div>
                          <div style={{ fontWeight: 700, fontSize: "1.02rem" }}>
                            {food.name || "Food Item"}
                          </div>
                          <div style={{ fontSize: "0.82rem", color: "#5b5b66" }}>
                            {entry.date} · {q}x ({food.servingSize || 1} {food.servingUnit || "serving"})
                          </div>
                        </div>
                      </div>

                      <div className="track-macros">
                        <span>{Math.round((food.calories || 0) * q)} kcal</span>
                        <span>P: {((food.protein || 0) * q).toFixed(1)}g</span>
                        <span>C: {((food.carbs || 0) * q).toFixed(1)}g</span>
                        <span>F: {((food.fats || 0) * q).toFixed(1)}g</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
