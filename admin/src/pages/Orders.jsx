import React, { useEffect, useState } from "react";
import { ChevronRight, Eye, ExternalLink, MapPin, Trash2, ChevronLeft, X } from "lucide-react";
import { adminApi } from "../lib";
import Swal from "sweetalert2";


const getLocalDate = () => {
    const date = new Date();

    return [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0"),
    ].join("-");
};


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

const DeliveryLocation = ({ order }) => {
    const latitude = Number(order?.latitude);
    const longitude = Number(order?.longitude);
    const accuracy = Number(order?.location_accuracy);

    const hasLocation =
        Number.isFinite(latitude) &&
        Number.isFinite(longitude) &&
        latitude >= -90 &&
        latitude <= 90 &&
        longitude >= -180 &&
        longitude <= 180;

    if (!hasLocation) {
        return (
            <section className="mt-6 rounded-xl border border-brand-border-light bg-brand-surface-soft p-5">
                <div className="flex items-start gap-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-dark text-white">
                        <MapPin size={17} />
                    </div>
                    <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-text-dark/90">
                            Delivery Location
                        </p>
                        <p className="mt-1 text-sm font-semibold text-brand-text-dark/70">
                            No pinned location
                        </p>
                        <p className="mt-1 text-xs text-brand-text-dark/55">
                            The customer did not provide GPS coordinates. Use the written address for delivery.
                        </p>
                    </div>
                </div>
            </section>
        );
    }

    const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
    const embedUrl = `https://www.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`;

    return (
        <section className="mt-6 overflow-hidden rounded-xl border border-brand-primary/20 bg-white">
            <div className="flex flex-col gap-3 border-b border-brand-border-light bg-brand-primary/5 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-start gap-3">
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-primary text-black">
                        <MapPin size={17} />
                    </div>
                    <div className="min-w-0">
                        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-text-dark/90">
                            Pinned Delivery Location
                        </p>
                        <p className="mt-1 break-all text-xs font-medium text-brand-text-dark/65">
                            {latitude.toFixed(6)}, {longitude.toFixed(6)}
                            {Number.isFinite(accuracy) && accuracy >= 0 && (
                                <span className="ml-2">
                                    · ±{Math.round(accuracy)}m accuracy
                                </span>
                            )}
                        </p>
                    </div>
                </div>

                <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-brand-primary px-4 py-2 text-xs font-bold text-black transition hover:bg-brand-primary-hover"
                >
                    <ExternalLink size={14} />
                    Open in Google Maps
                </a>
            </div>

            <div className="h-64 w-full bg-brand-surface-soft sm:h-72">
                <iframe
                    title={`Pinned delivery location for order ${order.order_id}`}
                    src={embedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>
        </section>
    );
};

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [selected, setSelected] = useState(null);
    const [error, setError] = useState("");
    const [selectedDate, setSelectedDate] = useState(getLocalDate);
    const [loading, setLoading] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const load = async (date = selectedDate) => {
        setLoading(true);
        setError("");

        try {
            const x = await adminApi.orders.list(1, date);
            setOrders(x.orders || []);

        } catch (e) {
            setError(e.message);
            setOrders([]);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        load(selectedDate);
    }, [selectedDate]);

    const goToday = () => {
        setSelectedDate(getLocalDate());
    };

    const changeDate = (days) => {
        const [year, month, day] = selectedDate.split("-").map(Number);
        const date = new Date(year, month - 1, day);
        date.setDate(date.getDate() + days);

        const nextDate = [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, "0"),
            String(date.getDate()).padStart(2, "0"),
        ].join("-");

        setSelectedDate(nextDate);
    };


    const formattedDate = new Date(`${selectedDate}T00:00:00`).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

    const isToday = selectedDate === new Date().toISOString().slice(0, 10);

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
            setSelected({
                ...selected,
                ...x.order
            });
            await load();

        } catch (e) {
            setError(e.message);
        }
    };

    const removeOrder = async (orderId, closeDetails = false) => {
        if (!orderId || deleting) return;

        const result = await Swal.fire({
            icon: "warning",
            title: "Delete Order?",
            html: `Are you sure you want to delete <strong>#${orderId}</strong>?<br><span style="font-size:13px;color:#666;">This action cannot be undone.</span>`,
            showCancelButton: true,
            confirmButtonText: "Yes, Delete",
            cancelButtonText: "Cancel",
            reverseButtons: true,
            focusCancel: true,
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            allowOutsideClick: false,
            allowEscapeKey: true,
        });

        if (!result.isConfirmed) return;

        try {
            setDeleting(true);
            setError("");

            await adminApi.orders.remove(orderId);
            if (closeDetails) {
                setSelected(null);
            }

            await load(selectedDate);
            await Swal.fire({
                icon: "success",
                title: "Order Deleted",
                text: `Order #${orderId} has been deleted successfully.`,
                confirmButtonText: "OK",
                confirmButtonColor: "#facc15",
            });
        } catch (e) {
            setError(e.message);

            await Swal.fire({
                icon: "error",
                title: "Delete Failed",
                text: e.message || "Unable to delete the order.",
                confirmButtonText: "OK",
                confirmButtonColor: "#dc2626",
            });
        } finally {
            setDeleting(false);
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
            {orders.length === 0 && !error && !loading && (
                <div className="rk-card-light grid place-items-center px-6 py-20 text-center">
                    <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-primary/15 text-3xl">📦</div>
                    <p className="mt-5 text-lg font-black text-brand-text-dark">No orders for this day</p>
                    <p className="mt-1 text-sm text-brand-text-dark/60">
                        No customer orders were placed on {formattedDate}.
                    </p>
                </div>
            )}

            {/* Filter */}
            <div className="flex flex-col gap-3 rounded-xl border border-brand-border-light bg-brand-surface p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-text-dark/60">Orders For</p>
                    <p className="mt-1 text-sm font-bold text-brand-text-dark sm:text-base">{formattedDate}</p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => changeDate(-1)}
                        disabled={loading}
                        aria-label="Previous day"
                        className="grid h-9 w-9 place-items-center rounded-md border border-brand-border-light bg-brand-surface text-brand-text-dark transition-colors hover:border-brand-primary hover:text-brand-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <ChevronLeft size={17} />
                    </button>

                    <button
                        type="button"
                        onClick={goToday}
                        disabled={isToday || loading}
                        className="rounded-md border border-brand-border-light bg-brand-surface px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-text-dark transition-colors hover:border-brand-primary hover:text-brand-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Today
                    </button>

                    <button
                        type="button"
                        onClick={() => changeDate(1)}
                        disabled={isToday || loading}
                        aria-label="Next day"
                        className="grid h-9 w-9 place-items-center rounded-md border border-brand-border-light bg-brand-surface text-brand-text-dark transition-colors hover:border-brand-primary hover:text-brand-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <ChevronRight size={17} />
                    </button>
                </div>
            </div>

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
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => open(o.order_id)}
                                                    aria-label="View order"
                                                    className="grid h-10 w-10 place-items-center rounded-md border border-brand-border-light bg-brand-surface text-brand-text-dark/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary hover:text-brand-primary-dark cursor-pointer"
                                                >
                                                    <Eye size={16} />
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={(event) => {
                                                        event.stopPropagation();
                                                        removeOrder(o.order_id);
                                                    }}
                                                    disabled={deleting}
                                                    aria-label={`Delete order ${o.order_id}`}
                                                    className="grid h-10 w-10 place-items-center rounded-md border border-brand-danger/20 bg-brand-surface text-brand-danger transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-danger hover:bg-brand-danger/10 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                                                >
                                                    <Trash2 size={16} />
                                                </button>

                                            </div>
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
                                    <b className="block font-medium text-brand-text-dark text-sm">
                                        #{o.order_id}
                                    </b>
                                    <span className="mt-1 block text-[13px] text-brand-text-dark/70 font-medium">
                                        {o.customer_name} · {o.phone}
                                    </span>
                                    <span className="mt-1 block font-bold text-sm text-brand-text-dark">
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
                                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-text-dark"> Order Details</p>
                                <h2 className="mt-1 text-sm sm:text-xl font-bold tracking-tight text-brand-text-dark">#{selected.order_id}</h2>
                                <p className="mt-1 text-xs text-brand-text-dark font-medium">
                                    {new Date(selected.placed_at).toLocaleString("en-IN")}
                                </p>
                            </div>

                            <div className="flex items-center gap-2">
                                <Status status={selected.status} />

                                <button
                                    type="button"
                                    onClick={() => removeOrder(selected.order_id, true)}
                                    disabled={deleting}
                                    aria-label={`Delete order ${selected.order_id}`}
                                    className="grid h-8 w-8 place-items-center rounded-md border border-brand-danger/30 text-brand-danger transition-colors hover:bg-brand-danger/10 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                                >
                                    <Trash2 size={16} />
                                </button>

                                <button
                                    onClick={() => setSelected(null)}
                                    aria-label="Close"
                                    className="grid h-8 w-8 place-items-center rounded-md border border-brand-border-light text-brand-text-dark/70 transition-colors hover:border-brand-danger/50 hover:text-brand-danger cursor-pointer"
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

                        <DeliveryLocation order={selected} />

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
                            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-text-dark/90">Items</p>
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

