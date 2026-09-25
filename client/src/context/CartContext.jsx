import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "rollking_cart_v1";
const CartContext = createContext(null);

function readCart() {
    try {
        const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(value) ? value : [];
    } catch {
        return [];
    }
}

export function CartProvider({ children }) {
    const [items, setItems] = useState(readCart);

    useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(items)), [items]);

    const addItem = (product, quantity = 1) => setItems((current) => {
        const existing = current.find((item) => item.id === product.id);
        if (existing) return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
        return [
            ...current,
            {
                id: product.id,
                name: product.name,
                subtitle: product.subtitle || product.description || "",
                price: Number(product.price),
                image: product.image || product.image_url || "",
                quantity
            }];
    });

    const setQuantity = (id, quantity) => setItems((current) => quantity <= 0 ? current.filter((item) => item.id !== id) : current.map((item) => item.id === id ? { ...item, quantity } : item));
    const increment = (id) => setItems((current) => current.map((item) => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
    const decrement = (id) => setItems((current) => current.flatMap((item) => item.id !== id ? [item] : item.quantity > 1 ? [{ ...item, quantity: item.quantity - 1 }] : []));
    const removeItem = (id) => setItems((current) => current.filter((item) => item.id !== id));
    const clearCart = () => setItems([]);

    const itemsCount = useMemo(() => items.reduce((sum, item) => sum + item.quantity, 0), [items]);
    const subtotal = useMemo(() => items.reduce((sum, item) => sum + item.price * item.quantity, 0), [items]);

    const value = useMemo(() => ({ items, addItem, setQuantity, increment, decrement, removeItem, clearCart, itemsCount, subtotal }), [items, itemsCount, subtotal]);
    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used inside CartProvider");
    return context;
}
