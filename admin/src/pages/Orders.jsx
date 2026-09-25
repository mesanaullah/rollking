import React, { useEffect, useState } from "react";
import { ChevronRight, Eye, X } from "lucide-react";
import { adminApi } from "../lib";

const statuses = [
    "placed",
    "preparing",
    "out-for-delivery",
    "delivered",
    "cancelled",
];


// STATUS BADGE
const statusStyles = {
    cancelled: "bg-brand-danger/15 text-brand-danger",
    delivered: "bg-brand-success/15 text-brand-success",
    "out-for-delivery": "bg-brand-primary/20 text-brand-primary-dark",
    preparing: "bg-brand-orange/15 text-brand-orange",
    placed: "bg-blue-500/10 text-blue-600",
};

const Status = ({ status }) => (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest ${statusStyles[status] || "bg-black/5 text-black/60"}`}>
        {status.replaceAll("-", " ")}
    </span>
);

// INFO CELL
const Info = ({ label, value }) => (
    <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-text-dark/90">
            {label}
        </p>
        <p className="mt-1.5 text-sm font-bold text-brand-text-dark">{value}</p>
    </div>
);

const money = (n) => `₹${Number(n || 0).toFixed(2)}`;

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [selected, setSelected] = useState(null);
    const [error, setError] = useState("");

    const load = () => adminApi.orders.list().then((x) => setOrders(x.orders));

    useEffect(() => {
        load().catch((e) => setError(e.message));
    }, []);

    const open = async (id) => {
        try {
            const x = await adminApi.orders.detail(id);
            setSelected(x.order);

        } catch (e) {
            setError(e.message);
        }
    };

    const update = async (status) => {
        try {
            const x = await adminApi.orders.status(selected.order_id, status);
            setSelected({ ...selected, ...x.order });
            await load();
        } catch (e) {
            setError(e.message);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 overflow-hidden rounded-xl border border-brand-border-light bg-brand-dark px-5 py-6 text-white sm:px-7 sm:py-7 lg:px-8">
                <div>
                    <div className="flex items-center gap-3">
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-text-muted">Live Queue</p>
                    </div>
                    <h1 className="mt-3 text-2xl  sm:text-3xl font-bold  text-brand-text">Orders</h1>
                    <p className="mt-2 text-sm text-brand-text-muted">
                        Receive customer orders and update delivery status.
                    </p>
                </div>

                <div className="rk-card-light flex items-center gap-3 px-4 py-2">
                    <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-brand-success" />
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-text-dark/70">
                        {orders.length} {orders.length === 1 ? "Order" : "Orders"}
                    </span>
                </div>
            </div>

            {/* ERROR */}
            {error && (
                <div className="rounded-md  border border-brand-danger/30 bg-brand-danger/5 px-4 py-3 text-sm font-bold text-brand-danger">
                    {error}
                </div>
            )}

            {/* EMPTY STATE */}
            {orders.length === 0 && !error && (
                <div className="rk-card-light grid place-items-center px-6 py-20 text-center">
                    <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-primary/15 text-3xl">📦</div>
                    <p className="mt-5 text-lg font-black text-brand-text-dark">
                        No orders yet
                    </p>
                    <p className="mt-1 text-sm text-brand-text-dark/60">
                        New customer orders will appear here in real time.
                    </p>
                </div>
            )}

            {/* ORDERS PANEL */}
            {orders.length > 0 && (
                <div className="bg-white overflow-hidden">

                    {/* ---------- Desktop table ---------- */}
                    <div className="hidden overflow-x-auto md:block">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-brand-orange/15 text-brand-dark text-xs uppercase tracking-[0.2em]">
                                <tr>
                                    <th className="px-5 py-3 border border-brand-border-light font-bold">S.No.</th>
                                    <th className="px-5 py-3 border border-brand-border-light font-bold">Order</th>
                                    <th className="px-4 py-3 border border-brand-border-light font-bold">Customer</th>
                                    <th className="px-4 py-3 border border-brand-border-light font-bold">Total</th>
                                    <th className="px-4 py-3 border border-brand-border-light font-bold">Status</th>
                                    <th className="px-4 py-3 border border-brand-border-light font-bold">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((o, index) => (
                                    <tr key={o.id} className="transition-colors hover:bg-brand-surface-soft/60">
                                        <td className="px-5 py-3 w-10 max-w-full border border-brand-border-light text-brand-dark">
                                            {index + 1}
                                        </td>
                                        <td className="px-5 py-3 border border-brand-border-light">
                                            <b className="text-brand-text-dark text-sm"> #{o.order_id}</b>
                                            <p className="mt-1 text-xs font-medium text-brand-text-dark">{new Date(o.placed_at).toLocaleString("en-IN")}</p>
                                        </td>
                                        <td className='px-4 py-3 border border-brand-border-light'>
                                            <b className="text-brand-text-dark">{o.customer_name}</b>
                                            <p className="mt-0.5 text-xs text-brand-text-dark font-medium">{o.phone}</p>
                                            <p className=" mt-0.5 text-xs text-brand-text-dark/90 font-medium">{o.locality}</p>
                                        </td>
                                        <td className="px-4 py-3 border border-brand-border-light font-bold text-brand-text-dark">{money(o.total)}</td>
                                        <td className='px-4 py-3 border border-brand-border-light'>
                                            <Status status={o.status} />
                                        </td>
                                        <td className="px-5 py-3 border border-brand-border-light">
                                            <button
                                                onClick={() => open(o.order_id)}
                                                aria-label="View order"
                                                className="grid h-10 w-10 place-items-center rounded-md border border-brand-border-light bg-brand-surface text-brand-text-dark/80 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary hover:text-brand-primary-dark"
                                            >
                                                <Eye size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* ---------- Mobile list ---------- */}
                    <div className="divide-y divide-brand-border-light/70 md:hidden">
                        {orders.map((o) => (
                            <button
                                key={o.id}
                                onClick={() => open(o.order_id)}
                                className="flex w-full items-center gap-3 p-4 text-left transition-colors hover:bg-brand-surface-soft/60"
                            >
                                <div className="min-w-0 flex-1">
                                    <b className="block text-brand-text-dark">
                                        #{o.order_id}
                                    </b>
                                    <span className="mt-0.5 block text-xs text-brand-text-dark/50">
                                        {o.customer_name} · {o.phone}
                                    </span>
                                    <span className="mt-1 block font-black tracking-tight text-brand-text-dark">
                                        {money(o.total)}
                                    </span>
                                </div>
                                <Status status={o.status} />
                                <ChevronRight size={18} className="text-brand-text-dark/40" />
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* DETAIL MODAL */}
            {selected && (
                <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
                    <div className="relative mx-auto mt-8 max-w-3xl overflow-hidden rounded-2xl border border-brand-border-light bg-brand-surface p-5 sm:p-8">
                        <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-brand-primary to-transparent" />

                        {/* Modal header */}
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-text-dark">
                                    Order Details
                                </p>
                                <h2 className="mt-1 text-xl font-bold tracking-tight text-brand-text-dark">
                                    #{selected.order_id}
                                </h2>
                                <p className="mt-1 text-xs text-brand-text-dark font-medium">
                                    {new Date(selected.placed_at).toLocaleString("en-IN")}
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <Status status={selected.status} />
                                <button
                                    onClick={() => setSelected(null)}
                                    aria-label="Close"
                                    className="grid h-8 w-8 place-items-center rounded-md cursor-pointer border border-brand-border-light text-brand-text-dark/70 transition-colors hover:border-brand-danger/50 hover:text-brand-danger"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Info grid */}
                        <div className="mt-7 grid gap-5 rounded-xl border border-brand-border-light bg-brand-surface-soft p-5 sm:grid-cols-2">
                            <Info label="Customer" value={selected.customer_name} />
                            <Info label="Phone" value={selected.phone} />
                            <Info label="Locality" value={selected.locality} />
                            <Info label="Delivery" value={selected.delivery_type} />
                            <Info label="Address" value={selected.address || "—"} />
                            <Info
                                label="Instructions"
                                value={selected.instructions || "—"}
                            />
                        </div>

                        {/* Total block */}
                        <div className="mt-6 rounded-xl border border-brand-primary/30 bg-brand-primary/5 p-5">
                            <div className="flex flex-wrap items-end justify-between gap-4">
                                <div>
                                    <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-brand-text-dark/90">Order Total</p>
                                    <p className="mt-1 text-3xl font-black tracking-tight text-brand-text-dark">
                                        {money(selected.total)}
                                    </p>
                                </div>

                                <div className="flex gap-6 text-xs">
                                    <div>
                                        <p className="font-bold uppercase tracking-widest text-brand-text-dark/90">Cost</p>
                                        <p className="mt-1 text-sm font-bold text-brand-text-dark">
                                            {money(selected.customer_cost)}
                                        </p>
                                    </div>
                                    <div>
                                        <p className="font-bold uppercase tracking-widest text-brand-text-dark/90">Profit</p>
                                        <p className="mt-1 text-sm font-bold text-brand-success">
                                            {money(selected.profit)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Update status */}
                        <div className="mt-7">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-text-dark/90">
                                Update Status
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {statuses.map((status) => {
                                    const isActive = selected.status === status;
                                    return (
                                        <button
                                            key={status}
                                            onClick={() => update(status)}
                                            className={`rounded-md cursor-pointer px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider transition-all duration-200 ${isActive
                                                ? "bg-brand-primary text-black"
                                                : "border border-brand-border-light bg-brand-surface text-brand-text-dark/90 hover:-translate-y-0.5 hover:border-brand-primary/60 hover:text-brand-text-dark"
                                                }`}
                                        >
                                            {status.replaceAll("-", " ")}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Items */}
                        <div className="mt-7">
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-text-dark/90">
                                Items
                            </p>
                            <div className="mt-3 divide-y divide-brand-border-light/70 overflow-hidden rounded-xl border border-brand-border-light">
                                {(selected.items || []).map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex items-center gap-4 bg-brand-surface p-4"
                                    >
                                        <img
                                            src={item.image_url || "/placeholder-food.jpg"}
                                            alt={item.product_name}
                                            className="h-14 w-14 rounded-lg object-cover"
                                        />
                                        <div className="flex-1">
                                            <b className="text-brand-text-dark font-bold">{item.product_name}</b>
                                            <p className="mt-0.5 text-xs font-medium text-brand-text-dark/90">
                                                Qty {item.quantity}
                                            </p>
                                        </div>
                                        <b className="tracking-tight text-brand-text-dark font-bold text-sm">
                                            {money(item.line_total)}
                                        </b>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

