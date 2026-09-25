import React, { useEffect, useState } from "react";
import { IndianRupee, TrendingUp } from "lucide-react";
import { adminApi } from "../lib";

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2, })}`;

//  METRIC
const metricVariants = {
    default: {
        iconWrap: "bg-brand-dark/5 text-brand-text-dark",
        value: "text-brand-text-dark",
    },
    primary: {
        iconWrap: "bg-brand-primary/20 text-brand-primary-dark",
        value: "text-brand-text-dark",
    },
    success: {
        iconWrap: "bg-brand-success/15 text-brand-success",
        value: "text-brand-success",
    },
    danger: {
        iconWrap: "bg-brand-danger/15 text-brand-danger",
        value: "text-brand-danger",
    },
};

const Metric = ({ icon: Icon, label, value, variant = "default" }) => {
    const styles = metricVariants[variant] || metricVariants.default;

    return (
        <div className="flex items-start justify-between bg-white rounded-xl border border-brand-border-light group p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40">
            <div>
                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-brand-text-dark">{label}</p>
                <p className={`mt-1 text-3xl font-extrabold tracking-tight ${styles.value}`}>{value}</p>
            </div>

            <div className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:-translate-y-0.5 ${styles.iconWrap}`}>
                <Icon size={22} />
            </div>
        </div>
    );
};


// MARGIN BAR
const MarginBar = ({ value }) => {
    const pct = Math.max(0, Math.min(100, Number(value) || 0));
    const tone = pct >= 40 ? "bg-brand-success" : pct >= 20 ? "bg-brand-primary" : "bg-brand-danger";

    return (
        <div className="flex min-w-27.5 items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-brand-surface-soft">
                <div
                    className={`h-full rounded-full transition-all duration-500 ${tone}`}
                    style={{ width: `${pct}%` }}
                />
            </div>
            <span className="w-12 shrink-0 text-right text-xs font-bold tabular-nums text-brand-text-dark">{pct.toFixed(1)}%</span>
        </div>
    );
};

export default function Reports() {
    const [rows, setRows] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        adminApi.reports
            .monthly()
            .then((x) => setRows(x.months))
            .catch((e) => setError(e.message));
    }, []);

    const totals = rows.reduce(
        (a, r) => ({
            orders: a.orders + r.orders,
            revenue: a.revenue + r.revenue,
            cost: a.cost + r.cost,
            profit: a.profit + r.profit,
        }),
        { orders: 0, revenue: 0, cost: 0, profit: 0 }
    );

    const overallMargin = totals.revenue
        ? ((totals.profit / totals.revenue) * 100).toFixed(1)
        : "0.0";

    return (
        <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 overflow-hidden rounded-xl border border-brand-border-light bg-brand-dark px-5 py-6 text-white sm:px-7 sm:py-7 lg:px-8">
                <div>
                    <div className="flex items-center gap-3">
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-text-soft">Financials</p>
                    </div>
                    <h1 className="mt-2 text-2xl sm:text-3xl font-bold text-brand-text">
                        Monthly P&amp;L
                    </h1>
                    <p className="mt-2 text-sm text-brand-text-muted">Revenue, food cost and profit by month.</p>
                </div>

                {rows.length > 0 && (
                    <div className="rk-card-light flex items-center gap-3 px-4 py-2">
                        <span className="inline-block h-2 w-2 rounded-full bg-brand-primary" />
                        <span className="text-xs font-bold uppercase tracking-widest text-brand-text-dark">
                            {overallMargin}% Avg Margin
                        </span>
                    </div>
                )}
            </div>

            {/* ERROR */}
            {error && (
                <div className="rounded-xl border border-brand-danger/30 bg-brand-danger/5 px-4 py-3 text-sm font-bold text-brand-danger">
                    {error}
                </div>
            )}


            {/* EMPTY STATE */}
            {rows.length === 0 && !error && (
                <div className="rk-card-light grid place-items-center px-6 py-20 text-center">
                    <div className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-primary/15 text-3xl">📊</div>
                    <p className="mt-5 text-lg font-black text-brand-text-dark">
                        No reports yet
                    </p>
                    <p className="mt-1 text-sm text-brand-text-dark/60">
                        Monthly P&amp;L data will appear here once orders come in.
                    </p>
                </div>
            )}

            {/* METRICS GRID */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <Metric
                    icon={IndianRupee}
                    label="Total Revenue"
                    value={money(totals.revenue)}
                    variant="primary"
                />
                <Metric
                    icon={IndianRupee}
                    label="Total Cost"
                    value={money(totals.cost)}
                    variant="danger"
                />
                <Metric
                    icon={TrendingUp}
                    label="Total Profit"
                    value={money(totals.profit)}
                    variant="success"
                />
                <Metric
                    icon={TrendingUp}
                    label="Orders"
                    value={totals.orders}
                    variant="default"
                />
            </div>


            {/* TABLE */}
            {rows.length > 0 && (
                <div className="bg-white overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-180 text-left text-sm">
                            <thead className="bg-brand-orange/15 text-brand-dark text-[11px] uppercase tracking-[0.2em]">
                                <tr>
                                    <th className="py-3 px-4 border border-brand-border-light">S.No.</th>
                                    <th className="py-3 px-4 border border-brand-border-light">Month</th>
                                    <th className="py-3 px-4 border border-brand-border-light">Orders</th>
                                    <th className="py-3 px-4 border border-brand-border-light">Revenue</th>
                                    <th className="py-3 px-4 border border-brand-border-light">Cost</th>
                                    <th className="py-3 px-4 border border-brand-border-light">Profit</th>
                                    <th className="py-3 px-5 border border-brand-border-light">Margin</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rows.map((r, index) => {
                                    const margin = r.revenue ? (r.profit / r.revenue) * 100 : 0;

                                    return (
                                        <tr
                                            key={r.month}
                                            className="transition-colors hover:bg-brand-surface-soft/60"
                                        >
                                            <td className="px-4 py-3 w-10 max-w-full border border-brand-border-light font-bold tracking-tight text-sm text-brand-text-dark">{index + 1}</td>
                                            <td className="px-4 py-3 border border-brand-border-light font-bold tracking-tight text-sm text-brand-text-dark">{r.month}</td>
                                            <td className="px-4 py-3 border border-brand-border-light text-brand-text-dark text-sm font-medium">{r.orders}</td>
                                            <td className="px-4 py-3 border border-brand-border-light text-sm font-medium text-brand-text-dark">{money(r.revenue)} </td>
                                            <td className="px-4 py-3 border border-brand-border-light text-sm font-medium text-brand-text-dark">{money(r.cost)}</td>
                                            <td className="px-4 py-3 border border-brand-border-light font-bold text-brand-success">{money(r.profit)}</td>
                                            <td className="px-4 py-3 border border-brand-border-light">
                                                <MarginBar value={margin} />
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

