import crypto from "node:crypto";

export function generateOrderId() {
    const stamp = Date.now().toString().slice(-10);
    const random = crypto.randomInt(100, 999);
    return `RK${stamp}${random}`;
}

export function normalizePhone(value) {
    const digits = String(value || "").replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
    return digits;
}

export function roundMoney(value) {
    return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}
