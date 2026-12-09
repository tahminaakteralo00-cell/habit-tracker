
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:7000/api";

const api = async (endpoint, options = {}) => {
  const token = localStorage.getItem("habit-tracker-token");

  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  let response;

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error(
      "Backend server-এর সঙ্গে সংযোগ করা যাচ্ছে না। Server চালু আছে কি না দেখো।"
    );
  }

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      result.message || `Request failed (${response.status})`
    );
  }

  return result;
};

export default api;
