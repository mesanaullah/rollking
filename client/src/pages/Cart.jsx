import React, { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowRight,
    Minus,
    Plus,
    ShoppingCart,
    Trash2,
    Truck, MapPin, Bike, Crown, CheckCircle2,
    Tag, ShieldCheck, LockKeyhole, FileText
} from "lucide-react";
import { useCart } from "../context/CartContext";

const Cart = () => {
    const navigate = useNavigate();
    const { items, increment, decrement, removeItem, clearCart, itemsCount, subtotal, } = useCart();
    const deliveryCharge = subtotal >= 299 || subtotal === 0 ? 0 : 29.99;
    const total = subtotal + deliveryCharge;

    if (!items.length) {
        return (
            <main className="bg-brand-surface-soft">
                <Hero />
                <div className="rk-container py-10">
                    <div className="flex min-h-96 flex-col items-center justify-center rounded-xl border border-brand-border-light bg-white px-5 text-center">
                        <ShoppingCart size={55} className="text-brand-primary" />
                        <h1 className="mt-5 text-2xl sm:text-3xl font-black text-brand-text-dark">Your Cart is Empty</h1>
                        <p className="mt-2 max-w-md text-sm text-brand-text-dark/60">
                            Add delicious rolls, biryani, momos and more from our menu.
                        </p>
                        <Link
                            to="/menu"
                            className="rk-btn-primary mt-6 gap-2 font-semibold"
                        >
                            Explore Menu <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="bg-brand-surface-soft">
            <Hero />

            <div className="rk-container py-6 sm:py-10">
                <div className="grid gap-5 lg:grid-cols-[1fr_340px]">

                    {/* Cart items */}
                    <section className="rounded-xl border border-brand-border-light bg-white p-4 sm:p-6">
                        <div className="flex items-center justify-between gap-3 border-b border-brand-border-light pb-4">
                            <h1 className="flex items-center gap-2 text-lg sm:text-xl font-extrabold text-brand-text-dark">
                                <ShoppingCart size={24} strokeWidth={2} /> Your Cart ({itemsCount} items)
                            </h1>
                            <button
                                type="button"
                                onClick={clearCart}
                                className="text-sm font-medium text-brand-danger cursor-pointer"
                            >
                                Clear Cart
                            </button>
                        </div>

                        <div className="mt-5 divide-y divide-gray-200">
                            {items.map((item) => (
                                <div
                                    key={item.id}
                                    className="grid grid-cols-[64px_1fr_auto] gap-3 py-4 sm:grid-cols-[88px_1fr_120px_90px]"
                                >
                                    <img
                                        src={item.image || "/placeholder-food.jpg"}
                                        alt={item.name}
                                        className="h-16 w-16 rounded-lg object-cover sm:h-20 sm:w-20 border border-brand-border-light"
                                    />

                                    <div className="min-w-0">
                                        <h2 className="text-sm font-bold text-brand-text-dark sm:text-base">{item.name}</h2>
                                        <p className="mt-1 text-xs text-brand-text-dark/80">{item.subtitle} </p>
                                        <p className="mt-2 font-extrabold text-brand-danger sm:hidden">₹{item.price * item.quantity}</p>
                                    </div>

                                    <p className="hidden sm:block text-base font-extrabold text-brand-danger">₹{item.price}</p>

                                    <div className="flex flex-col items-end gap-3">
                                        <div className="flex h-8 items-center rounded-md border border-brand-border-light">
                                            <button
                                                type="button"
                                                onClick={() => decrement(item.id)}
                                                className="flex h-full w-8 items-center justify-center cursor-pointer text-black"
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="flex h-full w-8 items-center justify-center border-x border-brand-border-light text-sm font-bold text-black">
                                                {item.quantity}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => increment(item.id)}
                                                className="flex h-full w-8 items-center justify-center text-black cursor-pointer"
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <Link
                            to="/menu"
                            className="mt-5 inline-flex items-center gap-2 rounded-md border border-brand-primary px-4 py-2 text-sm font-semibold text-brand-text-dark"
                        >
                            ← Continue Shopping
                        </Link>
                    </section>

                    {/* Order summary */}
                    <aside className="h-fit rounded-xl border border-brand-border-light bg-white p-5 sm:p-6 lg:sticky lg:top-24">
                        <div className="flex items-center gap-2 border-b border-brand-border-light pb-4">
                            <FileText size={24} className="text-brand-text-dark" />
                            <h2 className="text-lg sm:text-xl font-extrabold text-brand-text-dark">Order Summary</h2>
                        </div>

                        <div className="mt-5 space-y-3 text-sm">
                            <Row
                                label={`Items Total (${itemsCount} items)`}
                                value={`₹${subtotal.toFixed(2)}`}
                            />
                            <Row
                                label="Delivery Charge"
                                value={deliveryCharge ? `₹${deliveryCharge.toFixed(2)}` : "FREE"}
                                green={!deliveryCharge}
                            />

                            <div className="border-t border-brand-border-light pt-4">
                                <Row label="Total Amount" value={`₹${total.toFixed(2)}`} big />
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => navigate("/checkout")}
                            className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-brand-primary hover:bg-brand-primary-hover px-5 py-3 font-bold text-base text-black cursor-pointer"
                        >
                            <LockKeyhole size={18} />Complete Order <ArrowRight size={18} />
                        </button>

                        <div className="mt-4 flex items-start gap-2 rounded-lg bg-brand-surface-soft p-3 text-xs text-brand-text-dark/80">
                            <Truck size={16} className="shrink-0" />
                            Free delivery on orders above ₹299.
                        </div>
                    </aside>

                    {/* Delivery */}
                    <div className="rounded-xl border border-brand-border-light bg-brand-surface p-5">
                        <div className="flex gap-4">
                            <Truck size={34} strokeWidth={1.8} className="shrink-0 text-brand-text-dark" />
                            <div>
                                <h3 className="text-xl font-bold text-brand-text-dark">Way to Deliver</h3>
                                <p className="mt-0.5 text-sm text-brand-text-dark/70">
                                    Delivery available within 10 KM of Simri Bakhtiyarpur
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 flex gap-3 border-t border-brand-border-light pt-5">
                            <MapPin size={24} className="shrink-0 text-brand-danger" />

                            <p className="text-sm font-medium leading-relaxed text-brand-text-dark">
                                Simri Bakhtiyarpur, Kusmi, Sarbela, Paharpur, Phensa and nearby areas.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* footer */}
            <section className="rk-section-dark py-5 sm:py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4">
                        <div className="flex items-center gap-3 px-3 py-3 sm:px-5 lg:justify-center">
                            <span className="text-3xl">🍃</span>
                            <div>
                                <h3 className="text-sm font-bold text-white sm:text-base">Fresh Ingredients</h3>
                                <p className="text-[10px] text-brand-text-muted sm:text-xs">Always Fresh, Always Tasty</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 border-l border-brand-border px-3 py-3 sm:px-5 lg:justify-center">
                            <CheckCircle2 size={34} strokeWidth={1.8} className="shrink-0 text-brand-primary" />
                            <div>
                                <h3 className="text-sm font-bold text-white sm:text-base"> Hygienic Food</h3>
                                <p className="text-[10px] text-brand-text-muted sm:text-xs">Prepared with Care </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 border-t border-brand-border px-3 py-3 sm:border-l sm:px-5 lg:justify-center lg:border-t-0">
                            <Crown size={34} strokeWidth={1.8} className="shrink-0 text-brand-primary" />
                            <div>
                                <h3 className="text-sm font-bold text-white sm:text-base">Great Taste</h3>
                                <p className="text-[10px] text-brand-text-muted sm:text-xs">Loved by Everyone</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 border-l border-t border-brand-border px-3 py-3 sm:px-5 lg:justify-center lg:border-t-0">
                            <Bike size={35} strokeWidth={1.8} className="shrink-0 text-brand-primary" />
                            <div>
                                <h3 className="text-sm font-bold text-white sm:text-base">Fast Delivery</h3>
                                <p className="text-[10px] text-brand-text-muted sm:text-xs">Under 10 KM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};

const Row = ({ label, value, green, big }) => (
    <div className="flex items-center justify-between gap-3">
        <span className={big ? "text-base font-extrabold text-brand-dark" : "text-brand-dark font-medium text-sm"}>{label}</span>
        <span className={`${green ? "text-brand-success text-sm tracking-wider" : ""} ${big ? "text-2xl font-extrabold text-brand-danger" : "font-bold text-black text-base"}`}>
            {value}
        </span>
    </div>
);

const Hero = () => (
    <section className="relative min-h-100 overflow-hidden bg-brand-dark sm:min-h-115">
        <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/lyyvf2pr/image/upload/v1790345655/rollking_cart_hero.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-black/15" />
        <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/60 to-black/10" />

        <div className="rk-container relative flex min-h-100 items-center sm:min-h-115">
            <div>
                <h1 className="text-[clamp(3.8rem,10vw,7.8rem)] uppercase font-serif font-black leading-[0.85] text-white">
                    Your <span className="text-brand-primary">Cart</span>
                </h1>
                <p className="mt-4 pl-4 text-base sm:text-xl italic text-white">
                    Delicious food is just a few steps away!
                </p>
            </div>
        </div>
    </section>
);

export default Cart;