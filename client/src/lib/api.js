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
        // create: (payload) => request("/orders", { method: "POST", body: JSON.stringify(payload) }),
        create: (payload) => {
            const location = payload?.customer?.location;

            const latitude = location?.latitude;
            const longitude = location?.longitude;

            const hasLatitude = latitude !== null && latitude !== undefined && String(latitude).trim() !== "";
            const hasLongitude = longitude !== null && longitude !== undefined && String(longitude).trim() !== "";

            const parsedLatitude = Number(latitude);
            const parsedLongitude = Number(longitude);

            if (!hasLatitude || !hasLongitude || !Number.isFinite(parsedLatitude) || parsedLatitude < -90 || parsedLatitude > 90 || !Number.isFinite(parsedLongitude) || parsedLongitude < -180 || parsedLongitude > 180) {
                throw new Error("Please pin your delivery location before placing the order.");
            }

            return request("/orders", {
                method: "POST",
                body: JSON.stringify({
                    ...payload,
                    customer: {
                        ...payload.customer,
                        location: {
                            latitude: parsedLatitude,
                            longitude: parsedLongitude,
                            accuracy: location.accuracy != null && Number.isFinite(Number(location.accuracy)) ? Number(location.accuracy) : null,
                        },
                    },
                }),
            });
        },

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
