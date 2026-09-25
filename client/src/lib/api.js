const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, "");

async function request(path, options = {}) {
    const response = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            ...(options.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
            ...(options.headers || {})
        },
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(data.message || "Request failed.");
    return data;
}

export const api = {
    products: {
        list: () => request("/products/public")
    },

    orders: {
        create: (payload) => request("/orders", { method: "POST", body: JSON.stringify(payload) }),
        track: (orderId, phone) => {
            const params = new URLSearchParams();

            if (orderId) {
                params.set("orderId", orderId);
            }

            if (phone) {
                params.set("phone", phone);
            }

            return request(`/orders/track?${params.toString()}`);
        },
    },
};

export {
    API_URL
};
