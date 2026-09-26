const API = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");
const tokenKey = "rollking_admin_token";

export const getToken = () => localStorage.getItem(tokenKey);
export const setToken = (token) => localStorage.setItem(tokenKey, token);
export const clearToken = () => localStorage.removeItem(tokenKey);

export async function request(path, options = {}) {
    const headers = {
        ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
        ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}),
        ...(options.headers || {})
    };

    const res = await fetch(`${API}${path}`, { ...options, headers });
    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
        if (res.status === 401) clearToken();
        throw new Error(data.message || "Request failed.");
    } return data;
}

export const adminApi = {
    login: (email, password) => request("/auth/login",
        {
            method: "POST",
            body: JSON.stringify({ email, password })
        }),
    me: () => request("/auth/me"),

    products: {
        list: () => request("/products"),
        create: (form) => request("/products", { method: "POST", body: form }), update: (id, form) => request(`/products/${id}`, { method: "PUT", body: form }), remove: (id) => request(`/products/${id}`, { method: "DELETE" })
    },

    categories: {
        list: () => request("/categories"),
        listPublic: () => request("/categories/public"),

        create: (payload) => request("/categories", {
            method: "POST",
            body: JSON.stringify(payload),
        }),

        update: (id, payload) => request(`/categories/${id}`, {
            method: "PUT",
            body: JSON.stringify(payload),
        }),

        remove: (id) => request(`/categories/${id}`, {
            method: "DELETE",
        }),
    },

    orders: {
        list: (page = 1, date = "") => request(`/orders/admin?page=${page}&limit=50${date ? `&date=${encodeURIComponent(date)}` : ""}`),
        latest: () => request(`/orders/admin?page=1&limit=10`),
        detail: (id) => request(`/orders/admin/${id}`),
        status: (id, status, note = "") => request(`/orders/admin/${id}/status`, { method: "PATCH", body: JSON.stringify({ status, note }) }),
        remove: (id) => request(`/orders/admin/${id}`, { method: "DELETE" }),
        stats: (month) => request(`/orders/admin/stats?month=${month}`)
    },

    reports: {
        monthly: () => request("/reports/monthly")
    }
};
