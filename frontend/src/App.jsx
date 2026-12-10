import React from "react";
import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
  useNavigate,
} from "react-router-dom";
import { clearToken, getCurrentUser, getToken } from "./api";
import Login from "./component/Login";
import Register from "./component/Register";
import Foods from "./component/Foods";
import LogFood from "./component/LogFood";
import MyTrack from "./component/MyTrack";
import AddFood from "./component/AddFood";
import Users from "./component/Users";

function ProtectedRoute({ children }) {
  const token = getToken();
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function Navbar() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    clearToken();
    navigate("/login");
  };

  return (
    <div className="nav-wrapper">
      <header className="top-nav">
        <NavLink to="/foods" className="nav-brand">
          <span className="nav-brand-dot">N</span>
          <span>Nutrify</span>
        </NavLink>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/foods" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Foods
          </NavLink>
          <NavLink to="/log-food" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Log Meal
          </NavLink>
          <NavLink to="/my-track" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            My Track
          </NavLink>
          {user?.role === "admin" && (
            <>
              <NavLink to="/add-food" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                Add Food
              </NavLink>
              <NavLink to="/users" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                Users
              </NavLink>
            </>
          )}
        </nav>

        <div className="nav-user-area">
          {user && (
            <span className="nav-user-pill">
              {user.email} · {user.role}
            </span>
          )}
          <button type="button" className="btn-gradient" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>
    </div>
  );
}

function AuthNavbar() {
  return (
    <div className="nav-wrapper">
      <header className="top-nav">
        <NavLink to="/login" className="nav-brand">
          <span className="nav-brand-dot">N</span>
          <span>Nutrify</span>
        </NavLink>

        <nav className="nav-links" aria-label="Authentication navigation">
          <NavLink to="/login" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Sign In
          </NavLink>
          <NavLink to="/register" className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
            Create Account
          </NavLink>
        </nav>

        <NavLink to="/register" className="btn-gradient">
          Get Started
        </NavLink>
      </header>
    </div>
  );
}

function AppLayout() {
  const token = getToken();

  return (
    <div className="app-shell">
      {token ? <Navbar /> : <AuthNavbar />}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/foods"
          element={
            <ProtectedRoute>
              <Foods />
            </ProtectedRoute>
          }
        />
        <Route
          path="/log-food"
          element={
            <ProtectedRoute>
              <LogFood />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-track"
          element={
            <ProtectedRoute>
              <MyTrack />
            </ProtectedRoute>
          }
        />
        <Route
          path="/add-food"
          element={
            <ProtectedRoute>
              <AddFood />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <Users />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to={token ? "/foods" : "/login"} replace />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
