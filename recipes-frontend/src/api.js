export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

export async function fetchRecipes(page=1, limit=15) {
  const res = await fetch(`${API_URL}/api/recipes?page=${page}&limit=${limit}`);
  return res.json();
}

export async function searchRecipes(params) {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API_URL}/api/recipes/search?${query}`);
  return res.json();
}
