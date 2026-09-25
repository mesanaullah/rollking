import React, { useEffect, useState } from "react";
import { Navigate, NavLink, Route, Routes, useNavigate } from "react-router-dom";
import {
    BarChart3,
    ClipboardList,
    LogOut,
    PackagePlus,
    LayoutDashboard,
    Menu, Crown, X,
} from "lucide-react";
import { adminApi, clearToken, getToken } from "./lib";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Orders from "./pages/Orders";
import Reports from "./pages/Reports";

import NotificationBell from "./components/NotificationBell";



// PROTECTED
function Protected({ children }) {
    const [ok, setOk] = useState(null);

    useEffect(() => {
        if (!getToken()) return setOk(false);
        adminApi
            .me()
            .then(() => setOk(true))
            .catch(() => setOk(false));
    }, []);

    if (ok === null) {
        return (
            <div className="grid min-h-screen place-items-center bg-brand-dark">
                <div className="flex flex-col items-center gap-4">
                    <div className="relative grid h-14 w-14 place-items-center rounded-2xl border border-brand-primary/30 bg-brand-primary/10">
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-brand-primary border-t-transparent" />
                        <span className="pointer-events-none absolute inset-0 rounded-2xl shadow-[0_0_35px_rgba(250,204,21,0.25)]" />
                    </div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-text-muted">
                        Checking Session
                    </p>
                </div>
            </div>
        );
    }

    return ok ? children : <Navigate to="/login" replace />;
}


// LAYOUT
function Layout({ children }) {
    const [open, setOpen] = useState(false);
    const nav = useNavigate();

    const links = [
        { to: "/", label: "Dashboard", icon: LayoutDashboard },
        { to: "/products", label: "Products", icon: PackagePlus },
        { to: "/orders", label: "Orders", icon: ClipboardList },
        { to: "/reports", label: "P&L Reports", icon: BarChart3 },
    ];

    const logout = () => {
        clearToken();
        nav("/login", { replace: true });
    };

    return (
        <div className="min-h-screen bg-brand-surface-soft">

            {/* MOBILE OVERLAY */}
            {open && (
                <div
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
                    aria-hidden="true"
                />
            )}

            {/* SIDEBAR */}
            <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-brand-border bg-brand-dark transition-transform duration-300 ease-out lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`} >
                <div className="pointer-events-none absolute -top-24 -left-24 h-56 w-56 rounded-full bg-brand-primary/5 blur-3xl" />

                {/* Brand */}
                <div className="relative flex items-center justify-between border-b border-brand-border px-5 py-5">
                    <div className="flex items-center gap-2">
                        <Crown className="fill-brand-primary text-brand-primary" size={34} />
                        <div className="leading-tight">
                            <p className="text-sm font-black font-serif tracking-tight text-brand-primary">ROLL KING</p>
                            <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.25em] text-brand-text-muted">Admin</p>
                        </div>
                    </div>

                    <button
                        onClick={() => setOpen(false)}
                        aria-label="Close menu"
                        className="grid h-8 w-8 place-items-center rounded-md text-white transition-colors hover:bg-white/5 hover:text-brand-text lg:hidden"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Nav */}
                <nav className="relative flex-1 overflow-y-auto px-3 py-6">
                    <p className="px-3 pb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-brand-text-muted">Menu</p>

                    <div className="space-y-1.5">
                        {links.map(({ to, label, icon: Icon }) => (
                            <NavLink
                                key={to}
                                to={to}
                                onClick={() => setOpen(false)}
                                end={to === "/"}
                                className={({ isActive }) => `group relative flex items-center gap-3 rounded-md px-3 py-3 text-sm font-medium transition-all duration-200 
                                ${isActive
                                        ? "bg-brand-primary text-black"
                                        : "text-brand-text-soft/80 hover:bg-white/5 hover:text-brand-text"
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        <span className={`absolute left-0 top-1/2 h-6 w-0.5 -translate-y-1/2 rounded-full bg-brand-primary transition-opacity ${isActive ? "opacity-0" : "opacity-0"}`} />
                                        <Icon size={18} className={isActive ? "text-black" : "text-brand-text-muted transition-colors group-hover:text-brand-primary"} />
                                        <span className="flex-1">{label}</span>
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </div>
                </nav>

                {/* Logout */}
                <div className="relative border-t border-brand-border p-3">
                    <button
                        onClick={logout}
                        className="group flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-brand-text-muted transition-all duration-200 hover:bg-brand-danger/10 hover:text-brand-danger cursor-pointer"
                    >
                        <LogOut size={19} className="transition-transform group-hover:-translate-x-0.5" />Logout
                    </button>
                    <p className="px-3 pt-2 text-[10px] font-medium text-brand-text-muted/50">
                        Roll King © {new Date().getFullYear()}
                    </p>
                </div>
            </aside>

            {/* MAIN  */}
            <div className="lg:pl-64">
                <header className="sticky top-0 z-30 border-b border-brand-border-light bg-brand-surface/90 backdrop-blur-md">
                    <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">

                        {/* Left for mobile */}
                        <div className="flex items-center gap-3 sm:hidden">
                            <button
                                onClick={() => setOpen(true)}
                                aria-label="Open menu"
                                className="flex items-center bg-brand-surface text-brand-text-dark transition-colors hover:border-brand-primary hover:text-brand-primary-dark"
                            >
                                <Menu size={24} />
                            </button>
                        </div>

                        {/* Center title */}
                        <p className="hidden text-sm font-bold uppercase tracking-widest text-brand-text-dark md:block">Roll King Admin</p>

                        {/* Right */}
                        <div className="flex items-center gap-2">
                            <NotificationBell />
                            <a
                                href={
                                    import.meta.env.VITE_CLIENT_URL ||
                                    "http://localhost:5173"
                                }
                                target="_blank"
                                rel="noreferrer"
                                className="hidden sm:inline-flex group  items-center gap-2 rounded-md border border-brand-primary/40 bg-brand-primary/10 px-3.5 py-2 text-xs font-bold uppercase tracking-widest text-brand-primary-dark transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary hover:bg-brand-primary hover:text-black"
                            >
                                View Website
                                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                                    ↗
                                </span>
                            </a>
                        </div>
                    </div>
                </header>

                {/* PAGE */}
                <main className="p-4 sm:p-6 lg:p-8">{children}</main>
            </div>
        </div>
    );
}

// APP
export default function App() {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />

            <Route
                path="*"
                element={
                    <Protected>
                        <Layout>
                            <Routes>
                                <Route path="/" element={<Dashboard />} />
                                <Route path="/products" element={<Products />} />
                                <Route path="/orders" element={<Orders />} />
                                <Route path="/reports" element={<Reports />} />
                            </Routes>
                        </Layout>
                    </Protected>
                }
            />
        </Routes>
    );
}