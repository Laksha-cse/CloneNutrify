export const API_BASE = (import.meta.env.VITE_API_BASE || "").replace(/\/$/, "");

export function getToken() {
  return localStorage.getItem("token") || sessionStorage.getItem("token") || "";
}

export function setToken(token, remember = true) {
  if (remember) {
    localStorage.setItem("token", token);
    sessionStorage.removeItem("token");
  } else {
    sessionStorage.setItem("token", token);
    localStorage.removeItem("token");
  }
}

export function clearToken() {
  localStorage.removeItem("token");
  sessionStorage.removeItem("token");
}

export function getCurrentUser() {
  const token = getToken();
  if (!token) return null;
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
}

export function formatTrackDate(isoDate) {
  const d = isoDate ? new Date(isoDate) : new Date();
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

export async function apiRequest(path, options = {}) {
  const token = getToken();
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };

  if (token && !headers.Authorization) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { message: text };
  }

  if (!res.ok) {
    throw new Error(data?.message || `Request failed (${res.status})`);
  }

  return data;
}

export async function loginUser(credentials) {
  const data = await apiRequest("/api/users/login", {
    method: "POST",
    body: JSON.stringify(credentials),
  });
  if (!data?.token) {
    throw new Error(data?.message || "Invalid email or password");
  }
  return data;
}

export function registerUser(payload) {
  return apiRequest("/api/users/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getFoods() {
  return apiRequest("/api/foods/foods");
}

export function addFood(foodPayload) {
  return apiRequest("/api/foods/addfood", {
    method: "POST",
    body: JSON.stringify(foodPayload),
  });
}

export function addFoodTrack(trackPayload) {
  return apiRequest("/api/tracks/addFoodTrack", {
    method: "POST",
    body: JSON.stringify(trackPayload),
  });
}

export function getMyTrack(userId) {
  return apiRequest(`/api/tracks/mytrack/${userId}`);
}

export function getMyTrackByDate(userId, isoDate) {
  return apiRequest(`/api/tracks/mytrack/${userId}/${isoDate}`);
}

export function getUsers() {
  return apiRequest("/api/users/all");
}
