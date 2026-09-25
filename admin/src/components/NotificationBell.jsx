import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Bell,
    Check,
    CheckCheck,
    ChevronRight,
    Clock3,
    RefreshCw,
} from "lucide-react";

import { adminApi } from "../lib";

const SEEN_KEY = "rollking_admin_seen_orders";
const POLL_INTERVAL = 30_000;

const STATUS_CONFIG = {
    placed: {
        label: "Placed",
        className: "bg-blue-500/10 text-blue-600 border-blue-500/20",
    },

    preparing: {
        label: "Preparing",
        className: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    },

    "out-for-delivery": {
        label: "Out for delivery",
        className: "bg-purple-500/10 text-purple-600 border-purple-500/20",
    },

    delivered: {
        label: "Delivered",
        className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    },

    cancelled: {
        label: "Cancelled",
        className: "bg-red-500/10 text-red-600 border-red-500/20",
    },
};

function readSeenOrders() {
    try {
        const raw = localStorage.getItem(SEEN_KEY);
        if (!raw) return [];

        const parsed = JSON.parse(raw);

        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveSeenOrders(orderIds) {
    try {
        const unique = [...new Set(orderIds)];
        localStorage.setItem(
            SEEN_KEY,
            JSON.stringify(unique.slice(-100))
        );
    } catch {
        // Ignore localStorage failures.
    }
}

function formatRelativeTime(value) {
    if (!value) return "";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
        return "";
    }

    const diff = Date.now() - date.getTime();
    if (diff < 0) {
        return "Just now";
    }

    const seconds = Math.floor(diff / 1000);
    if (seconds < 10) {
        return "Just now";
    }

    if (seconds < 60) {
        return `${seconds}s ago`;
    }

    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) {
        return `${minutes}m ago`;
    }

    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
        return `${hours}h ago`;
    }

    const days = Math.floor(hours / 24);
    if (days < 7) {
        return `${days}d ago`;
    }

    return date.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

function formatCurrency(value) {
    const amount = Number(value || 0);

    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2,
    }).format(amount);
}

function getOrderId(order) {
    return order?.order_id || order?.id || "";
}

function getOrderTime(order) {
    return order?.placed_at || order?.created_at || order?.updated_at;
}

function getStatus(status) {
    return (
        STATUS_CONFIG[status] || {
            label: status || "Unknown",
            className: "bg-brand-text-muted/10 text-brand-text-muted border-brand-border",
        }
    );
}

export default function NotificationBell() {
    const navigate = useNavigate();
    const containerRef = useRef(null);

    const [open, setOpen] = useState(false);
    const [orders, setOrders] = useState([]);
    const [seenOrders, setSeenOrders] = useState(() => readSeenOrders());
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    const fetchLatestOrders = async (silent = false) => {
        try {
            if (silent) {
                setRefreshing(true);
            } else {
                setLoading(true);
            }

            setError("");

            const response = await adminApi.orders.latest();
            const latest = Array.isArray(response?.orders) ? response.orders.slice(0, 10) : [];

            setOrders(latest);

        } catch (err) {
            setError(
                err.message || "Unable to load notifications."
            );

        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchLatestOrders();

        const interval = window.setInterval(() => {
            fetchLatestOrders(true);
        }, POLL_INTERVAL);

        return () => {
            window.clearInterval(interval);
        };
    }, []);

    useEffect(() => {
        const handlePointerDown = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setOpen(false);
            }
        };

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handlePointerDown);
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const unreadOrders = orders.filter(
        (order) => !seenOrders.includes(getOrderId(order))
    );

    const unreadCount = unreadOrders.length;
    const markAsRead = (orderId) => {
        if (!orderId) return;

        setSeenOrders((current) => {
            if (current.includes(orderId)) {
                return current;
            }

            const updated = [...current, orderId];
            saveSeenOrders(updated);

            return updated;
        });
    };

    const markAllAsRead = () => {
        const ids = orders.map(getOrderId).filter(Boolean);

        const updated = [
            ...new Set([
                ...seenOrders,
                ...ids,
            ]),
        ];

        setSeenOrders(updated);
        saveSeenOrders(updated);
    };

    const handleNotificationClick = (order) => {
        const orderId = getOrderId(order);

        markAsRead(orderId);
        setOpen(false);
        navigate("/orders");
    };

    return (
        <div  ref={containerRef} className="relative" >
            <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-label={unreadCount > 0
                    ? `${unreadCount} unread order notifications`
                    : "Order notifications"
                }
                aria-expanded={open}
                className="relative grid h-10 w-10 place-items-center rounded-md border border-brand-border-light bg-brand-surface text-brand-text-dark transition-all duration-200 hover:border-brand-primary hover:bg-brand-primary/10 hover:text-brand-primary-dark focus:outline-none focus:ring-2 focus:ring-brand-primary/30"
            >
                <Bell size={19} strokeWidth={2} />
                {unreadCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex min-h-5 min-w-5 items-center justify-center rounded-full border-2 border-brand-surface bg-brand-danger px-1 text-[9px] font-black leading-none text-white shadow-sm">
                        {unreadCount > 99 ? "99+" : unreadCount}
                    </span>
                )}
            </button>

            {/* Dropdown */}
            {open && (
                <div className="fixed left-3 right-3 top-18 z-100 max-h-[calc(100vh-84px)] overflow-hidden rounded-xl border border-brand-border-light bg-brand-surface shadow-2xl sm:absolute sm:left-auto sm:right-0 sm:top-[calc(100%+10px)] sm:w-97.5 sm:max-w-97.5 sm:max-h-none">
                    <div className="flex items-center justify-between border-b border-brand-border-light px-4 py-3">
                        <div>
                            <div className="flex items-center gap-2">
                                <Bell size={16} className="text-brand-primary-dark" />
                                <h3 className="text-sm font-bold text-brand-text-dark">Order Notifications</h3>
                            </div>

                            <p className="mt-0.5 text-[10px] text-brand-dark-light">
                                Latest 10 orders
                            </p>
                        </div>

                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={() =>
                                    fetchLatestOrders(true)
                                }
                                disabled={refreshing}
                                aria-label="Refresh notifications"
                                className="grid h-8 w-8 place-items-center cursor-pointer rounded-md text-brand-dark-light/60 transition-colors hover:bg-brand-surface-soft hover:text-brand-primary-dark disabled:opacity-50"
                            >
                                <RefreshCw size={15} className={refreshing ? "animate-spin" : ""} />
                            </button>

                            {unreadCount > 0 && (
                                <button
                                    type="button"
                                    onClick={markAllAsRead}
                                    title="Mark all as read"
                                    aria-label="Mark all as read"
                                    className="grid h-8 w-8 cursor-pointer place-items-center rounded-md text-brand-dark/60 transition-colors hover:bg-brand-surface-soft hover:text-brand-primary-dark"
                                >
                                    <CheckCheck size={16} />
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Body */}
                    <div className="max-h-105 overflow-y-auto">
                        {loading ? (
                            <div className="space-y-3 p-4">
                                {Array.from({ length: 4 }).map(
                                    (_, index) => (
                                        <div
                                            key={index}
                                            className="flex gap-3"
                                        >
                                            <div className="h-9 w-9 shrink-0 animate-pulse rounded-lg bg-brand-surface-soft" />
                                            <div className="min-w-0 flex-1 space-y-2">
                                                <div className="h-3 w-32 animate-pulse rounded bg-brand-surface-soft" />
                                                <div className="h-2.5 w-48 animate-pulse rounded bg-brand-surface-soft" />
                                                <div className="h-2.5 w-20 animate-pulse rounded bg-brand-surface-soft" />
                                            </div>
                                        </div>
                                    )
                                )}
                            </div>
                        ) : error ? (
                            <div className="px-4 py-8 text-center">
                                <p className="text-xs font-medium text-brand-danger">
                                    {error}
                                </p>

                                <button
                                    type="button"
                                    onClick={() =>
                                        fetchLatestOrders()
                                    }
                                    className="mt-3 rounded-md border border-brand-border px-3 py-2 text-xs font-semibold text-brand-text-dark transition-colors hover:border-brand-primary hover:text-brand-primary-dark"
                                >
                                    Try Again
                                </button>
                            </div>
                        ) : orders.length === 0 ? (
                            <div className="px-4 py-10 text-center">
                                <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-brand-surface-soft text-brand-text-muted">
                                    <Bell size={17} />
                                </div>

                                <p className="mt-3 text-xs font-semibold text-brand-text-dark">
                                    No orders yet
                                </p>

                                <p className="mt-1 text-[11px] text-brand-text-muted">
                                    New orders will appear here.
                                </p>
                            </div>
                        ) : (
                            <div>
                                {orders.map((order) => {
                                    const orderId = getOrderId(order);
                                    const isUnread = !seenOrders.includes(orderId);
                                    const status = getStatus(order.status);

                                    return (
                                        <button
                                            key={orderId}
                                            type="button"
                                            onClick={() => handleNotificationClick(order)}
                                            className={`group cursor-pointer flex w-full gap-3 border-b border-brand-border-light px-4 py-3 text-left transition-colors hover:bg-brand-surface-soft ${isUnread ? "bg-brand-primary/4.5" : ""}`}
                                        >
                                            <div className="relative shrink-0">
                                                <div className={`grid h-9 w-9 place-items-center rounded-lg ${isUnread ? "bg-brand-primary/15 text-brand-primary-dark" : "bg-brand-surface-soft text-brand-text-muted"}`}>
                                                    <Bell size={16} />
                                                </div>

                                                {isUnread && (
                                                    <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-brand-surface bg-brand-danger" />
                                                )}
                                            </div>

                                            {/* Content */}
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-start justify-between gap-2">
                                                    <div className="min-w-0">
                                                        <p className={`truncate text-xs ${isUnread ? "font-medium text-brand-text-dark" : "font-semibold text-brand-text-dark"}`}>
                                                            New order # {orderId}
                                                        </p>

                                                        <p className="mt-0.5 truncate text-[12px] text-brand-dark-soft">
                                                            {order.customer_name || "Customer"}
                                                        </p>
                                                    </div>

                                                    <ChevronRight size={15} className="mt-0.5 shrink-0 text-brand-dark/70 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-primary-dark" />
                                                </div>

                                                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                                                    <span className={`inline-flex items-center rounded-full border px-1.5 py-0.5 text-[9px] font-bold ${status.className}`}>
                                                        {status.label}
                                                    </span>

                                                    <span className="text-[10px] font-bold text-brand-text-dark">
                                                        {formatCurrency(order.total)}
                                                    </span>

                                                    <span className="ml-auto inline-flex items-center gap-1 text-[9px] text-brand-dark/80">
                                                        <Clock3 size={10} />
                                                        {formatRelativeTime( getOrderTime( order ) )}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Read indicator */}
                                            {isUnread && (
                                                <div className="mt-1 shrink-0">
                                                    <div className="grid h-5 w-5 place-items-center rounded-full bg-brand-primary text-black">
                                                        <Check
                                                            size={11}
                                                            strokeWidth={3}
                                                        />
                                                    </div>
                                                </div>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="border-t border-brand-border-light bg-brand-surface-soft/50 p-2">
                        <button
                            type="button"
                            onClick={() => {
                                setOpen(false);
                                navigate("/orders");
                            }}
                            className="flex w-full items-center justify-center gap-1.5 rounded-md px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-brand-text-muted transition-colors hover:bg-brand-surface hover:text-brand-primary-dark cursor-pointer"
                        >
                            View All Orders
                            <ChevronRight size={13} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}