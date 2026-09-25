import React, { useState } from "react";
import {
    ArrowRight,
    Bike,
    Check,
    CheckCircle2,
    ChevronRight,
    Clock3,
    Home,
    Search,
} from "lucide-react";

import { api } from "../lib/api";

const Step = ({ active, done, icon: Icon, title, time }) => (
    <div className="relative flex items-center gap-3 md:flex-col md:text-center">
        <div
            className={`flex h-10 sm:h-14 w-10 sm:w-14 items-center justify-center rounded-full
                 ${active
                    ? "bg-brand-primary text-black font-extrabold"
                    : "bg-brand-surface-soft text-brand-text-dark/50"
                }`
            }
        >
            <Icon size={27} className='w-5 sm:w-6 h-5 sm:h-6' />
        </div>
        <div>
            <h3 className={`font-bold text-sm ${active ? "text-brand-text-dark" : "text-brand-text-dark/60"}`}>{title}</h3>
            <p className="text-xs text-brand-text-dark mt-1">
                {time ? new Date(time).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", }) : "Pending"}
            </p>
        </div>
    </div>
);

const TrackOrder = () => {
    const [orderId, setOrderId] = useState("");
    const [phone, setPhone] = useState("");
    const [order, setOrder] = useState(null);
    const [history, setHistory] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const track = async (e) => {
        e.preventDefault();
        setError("");
        setOrder(null);
        setHistory([]);

        const cleanOrderId = orderId.trim();
        const cleanPhone = phone.trim();

        if (!cleanOrderId && !cleanPhone) {
            return setError("Enter your Order ID or mobile number.");
        }

        if (cleanPhone && !/^[6-9]\d{9}$/.test(cleanPhone)) {
            return setError("Enter a valid 10-digit mobile number.");
        }

        setLoading(true);

        try {
            const response = await api.orders.track(cleanOrderId || undefined, cleanPhone || undefined);

            setOrder(response.order);
            setHistory(response.order?.history || []);

        } catch (err) {
            setOrder(null);
            setHistory([]);
            setError(err.message);

        } finally {
            setLoading(false);
        }
    };

    const step = order ? order.status === "delivered" ? 3 : ["out-for-delivery"].includes(order.status) ? 2 : 1 : 0;

    return (
        <main className="bg-brand-surface-soft">
            <section className="relative min-h-100 overflow-hidden bg-brand-dark sm:min-h-115">
                <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/lyyvf2pr/image/upload/v1790335366/rollking_track_hero.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-black/15" />
                <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/60 to-black/10" />

                <div className="rk-container relative flex min-h-100 items-center sm:min-h-115">
                    <div>
                        <h1 className="text-[clamp(3.8rem,10vw,7.8rem)] uppercase leading-[0.82] tracking-tighter font-black font-serif text-white">
                            Track Your <span className="text-brand-primary">Order</span>
                        </h1>
                        <p className="mt-2 text-base italic text-white sm:text-xl">
                            Delicious food is on its way!
                        </p>
                    </div>
                </div>
            </section>

            <section className="rk-container py-6 sm:py-10">
                <form
                    onSubmit={track}
                    className="rounded-xl border border-brand-border-light bg-white p-5 sm:p-7"
                >
                    <h2 className="flex items-center gap-3 text-xl sm:text-2xl font-black text-brand-text-dark">
                        <Search size={20} /> Track Your Order
                    </h2>

                    <p className="mt-1 text-sm text-brand-text-dark/80">
                        Enter your Order ID, mobile number, or both to track your order.
                    </p>

                    <div className="mt-5 grid sm:flex items-center gap-2">
                        <input
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                            placeholder="Order ID (e.g. RK2510256842) "
                            className="rk-input text-sm w-full sm:max-w-sm"
                        />

                        <span className='text-xs text-center sm:text-start text-brand-dark'>Or</span>

                        <input
                            value={phone}
                            onChange={(e) =>
                                setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))
                            }
                            placeholder="Mobile Number (e.g. +91 XXXXXXXXXX)"
                            inputMode="numeric"
                            className="rk-input w-full sm:max-w-sm"
                        />

                        <button
                            disabled={loading}
                            className="mt-2 sm:mt-0 flex items-center justify-center gap-1 cursor-pointer bg-brand-primary py-2.5 px-4 rounded-md text-sm font-semibold text-black disabled:opacity-60"
                        >
                            {loading ? "Tracking..." : "Track Order"}
                            <ArrowRight size={16} />
                        </button>
                    </div>

                    {error && (
                        <p className="mt-3 text-sm font-medium text-brand-danger">{error}</p>
                    )}
                </form>

                {/* Order status */}
                {order && (
                    <>
                        <section className="mt-5 rounded-xl border border-brand-border-light bg-white p-5 sm:p-7">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h2 className="text-[16px] sm:text-lg font-bold text-brand-text-dark">Order #{order.order_id}</h2>
                                    <p className="mt-1 text-sm text-brand-text-dark">
                                        {new Date(order.placed_at).toLocaleString("en-IN")}
                                    </p>
                                </div>
                                <span className="rounded-md bg-brand-success/10 px-3 py-2 text-xs font-semibold uppercase text-brand-success">
                                    {order.status.replaceAll("-", " ")}
                                </span>
                            </div>

                            <div className="mt-8 grid gap-6 md:grid-cols-3">
                                <Step
                                    active={step >= 1}
                                    done={step > 1}
                                    icon={Check}
                                    title="Order Placed"
                                    time={history.find((x) => x.status === "placed")?.created_at}
                                />
                                <Step
                                    active={step >= 2}
                                    done={step > 2}
                                    icon={Bike}
                                    title="Out for Delivery"
                                    time={history.find((x) => x.status === "out-for-delivery")?.created_at}
                                />
                                <Step
                                    active={step >= 3}
                                    done={step >= 3}
                                    icon={Home}
                                    title="Delivered"
                                    time={order.delivered_at}
                                />
                            </div>

                            <div className="mt-7 flex items-start gap-4 rounded-xl bg-brand-success/10 p-5">
                                <Bike
                                    size={45}
                                    className="hidden shrink-0 text-brand-success sm:block"
                                />
                                <div>
                                    <h3 className="font-bold text-brand-text-dark">
                                        {order.status === "delivered" ? "Your order has been delivered!" : order.status === "cancelled" ? "Your order was cancelled." : "Your order is on its way!"}
                                    </h3>
                                    <p className="mt-1 text-sm text-brand-text-dark/80">
                                        {order.status === "delivered" ? "Enjoy your meal!" : "Our team is preparing your food and delivery partner will bring it to you."}
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Status history */}
                        <section className="mt-5 rounded-xl border border-brand-border-light bg-white p-5 sm:p-7">
                            <h2 className="flex items-center gap-3 text-base font-bold text-brand-text-dark">
                                <Clock3 size={18} />  Order Status History
                            </h2>

                            <div className="mt-5 divide-y divide-brand-border-light">
                                {history.slice().reverse().map((event) => (
                                    <div
                                        key={`${event.status}-${event.created_at}`}
                                        className="flex items-center justify-between gap-3 py-3"
                                    >
                                        <div className="flex items-center gap-3">
                                            <CheckCircle2 size={16} className="text-brand-success" />
                                            <span className="font-bold uppercase text-brand-dark text-sm">
                                                {event.status.replaceAll("-", " ")}
                                            </span>
                                        </div>
                                        <span className="text-xs text-brand-text-dark">
                                            {new Date(event.created_at).toLocaleString("en-IN")}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </>
                )}
            </section>
        </main>
    );
};

export default TrackOrder;