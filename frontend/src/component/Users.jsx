import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser, getUsers } from "../api";

export default function Users() {
  const navigate = useNavigate();
  const currentUser = getCurrentUser();
  const isAdmin = currentUser?.role === "admin";

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(isAdmin);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    setLoading(true);
    getUsers()
      .then((data) => {
        if (!active) return;
        setUsers(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || "Failed to load users");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [isAdmin]);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return users;
    return users.filter(
      (u) =>
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.role?.toLowerCase().includes(q)
    );
  }, [users, search]);

  if (!isAdmin) {
    return (
      <main className="light-editorial" style={{ marginTop: 24 }}>
        <div className="container" style={{ maxWidth: 680 }}>
          <div className="panel-card">
            <div className="section-eyebrow">Restricted Directory</div>
            <h2 className="section-title">Admin Access Required</h2>
            <p style={{ color: "#5b5b66", marginTop: 10, marginBottom: 18 }}>
              Only admins can view the registered users list. Normal users cannot view other accounts.
            </p>
            <button type="button" className="btn-gradient" onClick={() => navigate("/foods")}>
              Back to Foods
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
      <section className="editorial-hero" style={{ paddingBottom: 44 }}>
        <div className="hero-inner">
          <div>
            <div className="hero-kicker">
              <span className="hero-kicker-dot" />
              <span>Admin Member Directory</span>
            </div>
            <h1 className="hero-title">
              Registered <span className="serif-italic">Members</span>
            </h1>
            <p className="hero-subtitle">
              View all Nutrify member profiles, body metrics, and account roles in one protected admin view.
            </p>
          </div>

          <div className="hero-telemetry-card">
            <div className="telemetry-header">
              <span style={{ fontWeight: 700 }}>Directory Telemetry</span>
              <span className="telemetry-badge">Admin Only</span>
            </div>
            <div className="telemetry-grid">
              <div className="telemetry-stat">
                <div className="telemetry-stat-label">Total Accounts</div>
                <div className="telemetry-stat-value">{users.length}</div>
              </div>
              <div className="telemetry-stat">
                <div className="telemetry-stat-label">Admins</div>
                <div className="telemetry-stat-value">
                  {users.filter((u) => u.role === "admin").length}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="light-editorial">
        <div className="container">
          <div className="section-header-row">
            <div>
              <div className="section-eyebrow">Protected Endpoint</div>
              <h2 className="section-title">
                Member <span className="serif-italic">Profiles</span>
              </h2>
            </div>
            <span style={{ fontSize: "0.88rem", color: "#5b5b66", fontWeight: 600 }}>
              Showing {filteredUsers.length} of {users.length} users
            </span>
          </div>

          <div className="filter-bar">
            <input
              type="search"
              className="search-input-light"
              placeholder="Search by name, email, or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {error && <div className="alert-banner error" style={{ marginBottom: 18 }}>{error}</div>}

          {loading ? (
            <div className="panel-card">Loading users...</div>
          ) : filteredUsers.length === 0 ? (
            <div className="panel-card">No matching users found.</div>
          ) : (
            <div className="panel-card">
              <div className="track-list">
                {filteredUsers.map((member) => (
                  <div key={member._id} className="track-item">
                    <div className="track-item-left">
                      <div className="nav-brand-dot" style={{ width: 44, height: 44, fontSize: "1.1rem" }}>
                        {(member.name || "U").charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "1.02rem" }}>{member.name}</div>
                        <div style={{ fontSize: "0.84rem", color: "#5b5b66" }}>{member.email}</div>
                      </div>
                    </div>

                    <div className="track-macros" style={{ alignItems: "center" }}>
                      <span>Age: {member.age}</span>
                      <span>{member.height} cm</span>
                      <span>{member.weight} kg</span>
                      <span
                        style={{
                          padding: "4px 10px",
                          borderRadius: 999,
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          background: member.role === "admin" ? "#111116" : "#ece8e0",
                          color: member.role === "admin" ? "#fff" : "#111116",
                        }}
                      >
                        {member.role}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
