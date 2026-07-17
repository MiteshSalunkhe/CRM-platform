const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem("crmToken");

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    const validationMessage = result.errors
      ?.map((error) => error.message)
      .join(", ");

    throw new Error(validationMessage || result.message || "Request failed");
  }

  return result;
}
