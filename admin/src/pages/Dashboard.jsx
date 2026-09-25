import React, { useEffect, useState } from "react";
import {
    IndianRupee,
    PackageCheck,
    ShoppingBag,
    TrendingUp,
    CalendarDays,
    ArrowUpRight,
    CircleCheck,
    Clock3,
    ChefHat,
    Truck,
    XCircle,
    RefreshCw,
} from "lucide-react";

import { adminApi } from "../lib";

const money = (n) =>
    `₹${Number(n || 0).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;

const formatMonth = (value) => {
    if (!value) return "";

    const [year, month] = value.split("-");

    return new Date(Number(year), Number(month) - 1, 1).toLocaleDateString(
        "en-IN",
        {
            month: "long",
            year: "numeric",
        }
    );
};

const statusConfig = {
    placed: {
        label: "Placed",
        icon: Clock3,
        className: "bg-blue-50 text-blue-700 border-blue-100",
        iconClass: "bg-blue-100 text-blue-700",
    },
    preparing: {
        label: "Preparing",
        icon: ChefHat,
        className: "bg-orange-50 text-orange-700 border-orange-100",
        iconClass: "bg-orange-100 text-orange-700",
    },
    "out-for-delivery": {
        label: "Out for delivery",
        icon: Truck,
        className: "bg-purple-50 text-purple-700 border-purple-100",
        iconClass: "bg-purple-100 text-purple-700",
    },
    delivered: {
        label: "Delivered",
        icon: CircleCheck,
        className: "bg-green-50 text-green-700 border-green-100",
        iconClass: "bg-green-100 text-green-700",
    },
    cancelled: {
        label: "Cancelled",
        icon: XCircle,
        className: "bg-red-50 text-red-700 border-red-100",
        iconClass: "bg-red-100 text-red-700",
    },
};

// STAT CARD
const variantStyles = {
    default: {
        iconWrap: "bg-brand-dark/5 text-brand-text-dark",
        value: "text-brand-text-dark",
        accent: "bg-brand-dark",
    },

    primary: {
        iconWrap: "bg-brand-primary/20 text-brand-primary-dark",
        value: "text-brand-text-dark",
        accent: "bg-brand-primary",
    },

    success: {
        iconWrap: "bg-brand-success/15 text-brand-success",
        value: "text-brand-success",
        accent: "bg-brand-success",
    },

    danger: {
        iconWrap: "bg-brand-danger/15 text-brand-danger",
        value: "text-brand-danger",
        accent: "bg-brand-danger",
    },
};

export default function Dashboard() {
    const [stats, setStats] = useState(null);
    const [month, setMonth] = useState(
        new Date().toISOString().slice(0, 7)
    );
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const loadStats = async () => {
        setLoading(true);
        setError("");

        try {
            const data = await adminApi.orders.stats(month);
            setStats(data.stats);
        } catch (e) {
            setError(e?.message || "Unable to load dashboard data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadStats();
    }, [month]);

    const statusEntries = Object.entries(stats?.statusCounts || {});

    return (
        <div className="min-w-0 space-y-6 pb-8 sm:space-y-8">

            {/* HEADER */}
            <section className="relative overflow-hidden rounded-xl border border-brand-border-light bg-brand-dark px-5 py-6 text-white sm:px-7 sm:py-7 lg:px-8">
                <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand-primary/10 blur-[90px]" />
                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <div className="flex items-center gap-3">
                            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-white/70">
                                Restaurant overview
                            </p>
                        </div>

                        <h1 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight">Dashboard</h1>

                        <p className="mt-2 max-w-xl text-sm leading-6 text-white/50">
                            Monitor orders, revenue and profitability from one place.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-md border border-white/10 bg-white/5 p-1.5">
                        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-primary text-black">
                            <CalendarDays size={18} />
                        </div>

                        <div className="pr-1">
                            <p className="text-[10px] font-medium uppercase tracking-widest text-white/35">Reporting period</p>

                            <input
                                type="month"
                                value={month}
                                onChange={(e) => setMonth(e.target.value)}
                                className="mt-0.5 w-full min-w-36.25 bg-transparent text-sm font-bold text-white outline-none scheme-dark cursor-pointer"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* ERROR */}
            {error && (
                <div className="flex items-center justify-between gap-4 rounded-xl border border-brand-danger/20 bg-brand-danger/5 px-4 py-3 text-sm font-bold text-brand-danger">
                    <span>{error}</span>
                    <button
                        type="button"
                        onClick={loadStats}
                        className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-black transition-colors hover:bg-brand-danger/10"
                    >
                        <RefreshCw size={14} /> Retry
                    </button>
                </div>
            )}


            {/* MONTH LABEL */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-text-dark/80">Performance</p>
                    <h2 className="mt-1 text-xl font-extrabold tracking-tight text-brand-text-dark">{formatMonth(month)}</h2>
                </div>

                {!loading && stats && (
                    <div className="inline-flex items-center gap-2 rounded-full border border-brand-border-light bg-white px-3 py-1.5 text-xs font-bold text-brand-text-dark/55">
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-success" />
                        Live data
                    </div>
                )}
            </div>

            {/* STATS */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Stat
                    icon={ShoppingBag}
                    title="Total Orders"
                    value={stats?.orderCount || 0}
                    description="Orders received"
                    loading={loading}
                />

                <Stat
                    icon={IndianRupee}
                    title="Revenue"
                    value={money(stats?.revenue)}
                    description="Gross order revenue"
                    variant="primary"
                    loading={loading}
                />

                <Stat
                    icon={TrendingUp}
                    title="Profit"
                    value={money(stats?.profit)}
                    description="Net recorded profit"
                    variant="success"
                    loading={loading}
                />

                <Stat
                    icon={PackageCheck}
                    title="Cancelled"
                    value={stats?.cancelledOrders || 0}
                    description="Cancelled orders"
                    variant="danger"
                    loading={loading}
                />
            </div>


            {/* STATUS BREAKDOWN */}
            <section className="rk-card-light overflow-hidden">
                <div className="border-b border-brand-border-light px-5 py-5 sm:px-7">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <div className="flex items-center gap-3">
                                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-brand-text-dark">Order flow</p>
                            </div>

                            <h2 className="text-xl font-extrabold text-brand-text-dark">Status Breakdown</h2>
                        </div>

                        <p className="text-xs font-medium text-brand-text-dark/80">
                            {statusEntries.length ? `${statusEntries.length} active statuses` : "No status data"}
                        </p>
                    </div>
                </div>

                <div className="p-5 sm:p-7">
                    {loading ? (
                        <StatusSkeleton />
                    ) : statusEntries.length === 0 ? (
                        <div className="flex min-h-32 items-center justify-center rounded-xl border border-dashed border-brand-border-light bg-brand-surface-soft">
                            <p className="text-sm font-medium text-brand-text-dark/45">
                                No order data for this month.
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                            {statusEntries.map(([key, value]) => {
                                const config = statusConfig[key] || statusConfig.placed;
                                const Icon = config.icon;

                                return (
                                    <div key={key} className="group rounded-xl border border-brand-border-light bg-brand-surface-soft p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/40 hover:bg-white">
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-brand-text-dark">{config.label}</p>
                                                <p className="mt-1 text-3xl font-extrabold tracking-tight text-brand-text-dark">{value}</p>
                                            </div>

                                            <div className={`flex h-10 w-10 items-center justify-center rounded-md ${config.iconClass}`}>
                                                <Icon size={18} />
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}



const Stat = ({ icon: Icon, title, value, description, variant = "default", loading = false, }) => {
    const styles = variantStyles[variant] || variantStyles.default;

    return (
        <div className="group relative overflow-hidden rounded-xl border border-brand-border-light bg-brand-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 sm:p-6">
            <div className={`absolute inset-x-0 top-0 h-0.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${styles.accent}`} />

            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-brand-text-dark">{title}</p>

                    {loading ? (
                        <div className="mt-2 h-9 w-32 animate-pulse rounded-lg bg-brand-dark/5" />
                    ) : (
                        <p className={`mt-1 wrap-break-word text-2xl font-extrabold tracking-tight sm:text-3xl ${styles.value}`}>{value}</p>
                    )}
                    <p className="mt-2 text-xs sm:text-sm font-medium text-brand-text-dark">{description}</p>
                </div>

                <div className={`flex h-12 w-12 items-center justify-center rounded-md transition-transform duration-300 group-hover:-translate-y-0.5 ${styles.iconWrap}`}>
                    <Icon size={24} strokeWidth={2.2} />
                </div>
            </div>
        </div>
    );
};

/* =========================================================
   STATUS SKELETON
========================================================= */

const StatusSkeleton = () => {
    return (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, index) => (
                <div
                    key={index}
                    className="rounded-xl border border-brand-border-light bg-brand-surface-soft p-4"
                >
                    <div className="h-10 w-10 animate-pulse rounded-xl bg-brand-dark/5" />

                    <div className="mt-5 h-3 w-20 animate-pulse rounded bg-brand-dark/5" />

                    <div className="mt-2 h-8 w-12 animate-pulse rounded bg-brand-dark/5" />
                </div>
            ))}
        </div>
    );
};