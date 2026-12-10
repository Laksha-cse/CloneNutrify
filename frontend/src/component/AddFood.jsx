import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addFood, getCurrentUser } from "../api";

const INITIAL_FOOD = {
  name: "",
  category: "",
  image: "",
  servingSize: "100",
  servingUnit: "g",
  foodType: "Vegetarian",
  calories: "",
  protein: "",
  carbs: "",
  fats: "",
  fiber: "0",
  sugar: "0",
  saturatedFat: "0",
  cholesterol: "0",
  sodium: "0",
  potassium: "0",
  vitaminC: "0",
  calcium: "0",
  iron: "0",
};

export default function AddFood() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const [form, setForm] = useState(INITIAL_FOOD);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const numericFields = [
        "servingSize",
        "calories",
        "protein",
        "carbs",
        "fats",
        "fiber",
        "sugar",
        "saturatedFat",
        "cholesterol",
        "sodium",
        "potassium",
        "vitaminC",
        "calcium",
        "iron",
      ];
      const payload = { ...form };
      numericFields.forEach((key) => {
        payload[key] = Number(payload[key] || 0);
      });
      await addFood(payload);
      setSuccess(`"${form.name}" added to the Nutrify catalog!`);
      setForm(INITIAL_FOOD);
    } catch (err) {
      setError(err.message || "Failed to add food");
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== "admin") {
    return (
      <main className="light-editorial" style={{ marginTop: 24 }}>
        <div className="container" style={{ maxWidth: 680 }}>
          <div className="panel-card">
            <div className="section-eyebrow">Restricted Studio</div>
            <h2 className="section-title">Admin Access Required</h2>
            <p style={{ color: "#5b5b66", marginTop: 10, marginBottom: 18 }}>
              Only users with the <strong>admin</strong> role can add new foods to the catalog.
            </p>
            <button type="button" className="btn-gradient" onClick={() => navigate("/foods")}>
              Back to Food Catalog
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      <section className="editorial-hero" style={{ paddingBottom: 42 }}>
        <div className="hero-inner" style={{ gridTemplateColumns: "1fr" }}>
          <div>
            <div className="hero-kicker">
              <span className="hero-kicker-dot" />
              <span>Admin Nutrition Studio</span>
            </div>
            <h1 className="hero-title">
              Curate <span className="serif-italic">Verified</span> Catalog Foods
            </h1>
            <p className="hero-subtitle">
              Publish new whole foods with complete macronutrient and micronutrient telemetry.
            </p>
          </div>
        </div>
      </section>

      <main className="light-editorial">
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="panel-card">
            <form className="form-stack" onSubmit={handleSubmit}>
              {error && <div className="alert-banner error">{error}</div>}
              {success && <div className="alert-banner success">{success}</div>}

              <div className="section-eyebrow">1 · Identity &amp; Serving</div>
              <div className="form-grid-2">
                <div className="field-group">
                  <label htmlFor="food-name">Food Name</label>
                  <input id="food-name" name="name" required minLength={2} className="field-input" placeholder="Avocado Toast" value={form.name} onChange={handleChange} />
                </div>
                <div className="field-group">
                  <label htmlFor="food-cat">Category</label>
                  <input id="food-cat" name="category" required className="field-input" placeholder="Breakfast / Protein / Fruit" value={form.category} onChange={handleChange} />
                </div>
                <div className="field-group">
                  <label htmlFor="food-img">Image URL</label>
                  <input id="food-img" name="image" required className="field-input" placeholder="https://..." value={form.image} onChange={handleChange} />
                </div>
                <div className="field-group">
                  <label htmlFor="food-type">Food Type</label>
                  <select id="food-type" name="foodType" className="field-input" value={form.foodType} onChange={handleChange}>
                    <option value="Vegetarian">Vegetarian</option>
                    <option value="Non-Vegetarian">Non-Vegetarian</option>
                  </select>
                </div>
                <div className="field-group">
                  <label htmlFor="food-size">Serving Size</label>
                  <input id="food-size" name="servingSize" type="number" min={1} required className="field-input" value={form.servingSize} onChange={handleChange} />
                </div>
                <div className="field-group">
                  <label htmlFor="food-unit">Serving Unit</label>
                  <input id="food-unit" name="servingUnit" required className="field-input" placeholder="g / ml / piece" value={form.servingUnit} onChange={handleChange} />
                </div>
              </div>

              <div className="section-eyebrow" style={{ marginTop: 12 }}>2 · Macronutrients</div>
              <div className="nutrient-grid">
                {[
                  ["calories", "Calories (kcal)"],
                  ["protein", "Protein (g)"],
                  ["carbs", "Carbs (g)"],
                  ["fats", "Fats (g)"],
                  ["fiber", "Fiber (g)"],
                  ["sugar", "Sugar (g)"],
                  ["saturatedFat", "Saturated Fat (g)"],
                ].map(([key, label]) => (
                  <div key={key} className="field-group">
                    <label htmlFor={`f-${key}`}>{label}</label>
                    <input
                      id={`f-${key}`}
                      name={key}
                      type="number"
                      min={0}
                      step="any"
                      required
                      className="field-input"
                      value={form[key]}
                      onChange={handleChange}
                    />
                  </div>
                ))}
              </div>

              <div className="section-eyebrow" style={{ marginTop: 12 }}>3 · Micronutrients (mg)</div>
              <div className="nutrient-grid">
                {[
                  ["cholesterol", "Cholesterol"],
                  ["sodium", "Sodium"],
                  ["potassium", "Potassium"],
                  ["vitaminC", "Vitamin C"],
                  ["calcium", "Calcium"],
                  ["iron", "Iron"],
                ].map(([key, label]) => (
                  <div key={key} className="field-group">
                    <label htmlFor={`f-${key}`}>{label}</label>
                    <input
                      id={`f-${key}`}
                      name={key}
                      type="number"
                      min={0}
                      step="any"
                      required
                      className="field-input"
                      value={form[key]}
                      onChange={handleChange}
                    />
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
                <button type="submit" className="btn-gradient" disabled={loading} style={{ paddingInline: 26, paddingBlock: 13 }}>
                  {loading ? "Publishing..." : "Publish Food Item"}
                </button>
                <button type="button" className="btn-soft-light" style={{ flex: "0 0 auto", paddingInline: 20 }} onClick={() => navigate("/foods")}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}
