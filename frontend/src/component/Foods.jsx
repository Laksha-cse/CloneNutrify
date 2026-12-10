import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, getFoods } from "../api";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80";

export default function Foods() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [foodType, setFoodType] = useState("All");
  const [selectedFood, setSelectedFood] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getFoods()
      .then((data) => {
        if (!active) return;
        setFoods(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || "Failed to load foods");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = new Set(foods.map((f) => f.category).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [foods]);

  const filteredFoods = useMemo(() => {
    const q = search.trim().toLowerCase();
    return foods.filter((item) => {
      const matchesSearch =
        !q ||
        item.name?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q);
      const matchesCat = category === "All" || item.category === category;
      const matchesType = foodType === "All" || item.foodType === foodType;
      return matchesSearch && matchesCat && matchesType;
    });
  }, [foods, search, category, foodType]);

  const stats = useMemo(() => {
    const total = foods.length;
    const veg = foods.filter((f) => f.foodType === "Vegetarian").length;
    const avgCal = total
      ? Math.round(foods.reduce((sum, f) => sum + Number(f.calories || 0), 0) / total)
      : 0;
    return { total, veg, nonVeg: total - veg, avgCal };
  }, [foods]);

  return (
    <>
      <section className="editorial-hero">
        <div className="hero-inner">
          <div>
            <div className="hero-kicker">
              <span className="hero-kicker-dot" />
              <span>AI-Driven Food Intelligence</span>
            </div>
            <h1 className="hero-title">
              Smart <span className="serif-italic">Nutrition</span>
              <br />
              Catalog &amp; Macros
            </h1>
            <p className="hero-subtitle">
              Explore verified whole foods, inspect full micronutrient profiles, and log your daily meals in one seamless editorial workspace.
            </p>
            <div className="hero-actions">
              <button type="button" className="btn-gradient" onClick={() => navigate("/log-food")}>
                + Log a Meal
              </button>
              <button type="button" className="btn-outline-dark" onClick={() => navigate("/my-track")}>
                View My Track
              </button>
              {user?.role === "admin" && (
                <button type="button" className="btn-outline-dark" onClick={() => navigate("/add-food")}>
                  + Add Catalog Food
                </button>
              )}
            </div>
          </div>

          <div className="hero-telemetry-card">
            <div className="telemetry-header">
              <span style={{ fontWeight: 700, fontSize: "0.95rem" }}>Catalog Telemetry</span>
              <span className="telemetry-badge">Live API</span>
            </div>
            <div className="telemetry-grid">
              <div className="telemetry-stat">
                <div className="telemetry-stat-label">Total Foods</div>
                <div className="telemetry-stat-value">{stats.total}</div>
              </div>
              <div className="telemetry-stat">
                <div className="telemetry-stat-label">Avg Calories</div>
                <div className="telemetry-stat-value">{stats.avgCal} kcal</div>
              </div>
              <div className="telemetry-stat">
                <div className="telemetry-stat-label">Vegetarian</div>
                <div className="telemetry-stat-value">{stats.veg}</div>
              </div>
              <div className="telemetry-stat">
                <div className="telemetry-stat-label">Non-Veg</div>
                <div className="telemetry-stat-value">{stats.nonVeg}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="light-editorial">
        <div className="container">
          <div className="section-header-row">
            <div>
              <div className="section-eyebrow">Curated Database</div>
              <h2 className="section-title">
                Explore <span className="serif-italic">Nutrient-Dense</span> Foods
              </h2>
            </div>
            <span style={{ fontSize: "0.88rem", color: "#5b5b66", fontWeight: 600 }}>
              Showing {filteredFoods.length} of {foods.length} items
            </span>
          </div>

          <div className="filter-bar">
            <input
              type="search"
              className="search-input-light"
              placeholder="Search food by name or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="pill-group">
              {["All", "Vegetarian", "Non-Vegetarian"].map((type) => (
                <button
                  key={type}
                  type="button"
                  className={`filter-pill ${foodType === type ? "active" : ""}`}
                  onClick={() => setFoodType(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {categories.length > 1 && (
            <div className="pill-group" style={{ marginBottom: 24 }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${category === cat ? "active" : ""}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {error && <div className="alert-banner error" style={{ marginBottom: 20 }}>{error}</div>}

          {loading ? (
            <div className="panel-card">Loading nutrition catalog...</div>
          ) : filteredFoods.length === 0 ? (
            <div className="panel-card">
              <h3>No foods match your filter</h3>
              <p style={{ color: "#5b5b66", marginTop: 6 }}>
                Try clearing your search or add new foods from the Admin studio.
              </p>
            </div>
          ) : (
            <div className="food-grid">
              {filteredFoods.map((food) => (
                <article key={food._id} className="food-card">
                  <div className="food-card-media">
                    <img
                      src={food.image || FALLBACK_IMAGE}
                      alt={food.name}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    <span className={`food-type-tag ${food.foodType === "Vegetarian" ? "veg" : "nonveg"}`}>
                      {food.foodType}
                    </span>
                    <span className="food-cal-tag">{food.calories} kcal</span>
                  </div>

                  <div className="food-card-body">
                    <div className="food-category">{food.category}</div>
                    <h3 className="food-name">{food.name}</h3>
                    <div className="food-serving">
                      Serving: {food.servingSize} {food.servingUnit}
                    </div>

                    <div className="macro-mini-row">
                      <div className="macro-mini-box">
                        <span>Protein</span>
                        <strong>{food.protein}g</strong>
                      </div>
                      <div className="macro-mini-box">
                        <span>Carbs</span>
                        <strong>{food.carbs}g</strong>
                      </div>
                      <div className="macro-mini-box">
                        <span>Fats</span>
                        <strong>{food.fats}g</strong>
                      </div>
                    </div>

                    <div className="food-card-actions">
                      <button
                        type="button"
                        className="btn-soft-light"
                        onClick={() => setSelectedFood(food)}
                      >
                        Nutrients
                      </button>
                      <button
                        type="button"
                        className="btn-dark-solid"
                        style={{ flex: 1 }}
                        onClick={() => navigate("/log-food", { state: { food } })}
                      >
                        Log Meal
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>

      {selectedFood && (
        <div className="modal-backdrop" onClick={() => setSelectedFood(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 16 }}>
              <div>
                <div className="section-eyebrow">{selectedFood.category} · {selectedFood.foodType}</div>
                <h2 style={{ fontSize: "1.65rem", fontWeight: 800 }}>{selectedFood.name}</h2>
                <p style={{ color: "#5b5b66", fontSize: "0.9rem" }}>
                  Per {selectedFood.servingSize} {selectedFood.servingUnit}
                </p>
              </div>
              <button type="button" className="btn-soft-light" style={{ flex: "0 0 auto" }} onClick={() => setSelectedFood(null)}>
                Close
              </button>
            </div>

            <div className="nutrient-grid">
              {[
                ["Calories", `${selectedFood.calories} kcal`],
                ["Protein", `${selectedFood.protein} g`],
                ["Carbs", `${selectedFood.carbs} g`],
                ["Fats", `${selectedFood.fats} g`],
                ["Fiber", `${selectedFood.fiber} g`],
                ["Sugar", `${selectedFood.sugar} g`],
                ["Saturated Fat", `${selectedFood.saturatedFat} g`],
                ["Cholesterol", `${selectedFood.cholesterol} mg`],
                ["Sodium", `${selectedFood.sodium} mg`],
                ["Potassium", `${selectedFood.potassium} mg`],
                ["Vitamin C", `${selectedFood.vitaminC} mg`],
                ["Calcium", `${selectedFood.calcium} mg`],
                ["Iron", `${selectedFood.iron} mg`],
              ].map(([label, value]) => (
                <div key={label} className="nutrient-cell">
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 22, display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button
                type="button"
                className="btn-gradient"
                onClick={() => navigate("/log-food", { state: { food: selectedFood } })}
              >
                Log {selectedFood.name}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
