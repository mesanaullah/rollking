import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Crown, LockKeyhole, Mail } from "lucide-react";
import { adminApi, setToken } from "../lib";

export default function Login() {
    const nav = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const data = await adminApi.login(email, password);
            setToken(data.token);
            nav("/", { replace: true });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="relative grid min-h-screen place-items-center overflow-hidden bg-brand-dark p-4">

            {/* ---------- Ambient glow accents ---------- */}
            <div className="rk-glow -left-20 -top-20" />
            <div className="rk-glow -bottom-24 -right-16 opacity-70" />

            {/* ---------- Subtle grid texture ---------- */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.035]"
            // style={{
            //     backgroundImage: "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            //     backgroundSize: "44px 44px",
            // }}
            />

            <form onSubmit={submit} className="relative w-full max-w-md overflow-hidden rounded-2xl border border-brand-border bg-brand-dark-soft/95 p-7 backdrop-blur sm:p-9">
                <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-brand-primary to-transparent" />

                <div className="text-center">
                    <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-xl border border-brand-primary/30 bg-brand-primary/10">
                        <Crown className="fill-brand-primary text-brand-primary" size={30} />
                        <span className="pointer-events-none absolute inset-0 rounded-xl shadow-[0_0_35px_rgba(250,204,21,0.25)]" />
                    </div>

                    <h1 className="mt-5 text-3xl font-black font-serif tracking-tight text-brand-text">Roll King</h1>
                    <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.3em] text-brand-text-muted">
                        Admin Panel
                    </p>

                    <div className="rk-divider mx-auto mt-5" />
                </div>

                {/* ---------- Inputs ---------- */}
                <div className="mt-8 space-y-5">
                    <label className="block">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-text-muted">
                            Email
                        </span>
                        <div className="group mt-2 flex items-center gap-3 rounded-md border border-brand-border bg-brand-dark px-3 transition-colors duration-200 focus-within:border-brand-primary">
                            <Mail size={16} className="shrink-0 text-brand-text-muted transition-colors duration-200 group-focus-within:text-brand-primary"/>
                            <input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                type="email"
                                required
                                autoComplete="email"
                                className="w-full py-2.5 bg-transparent px-1 text-sm font-medium text-brand-text outline-none placeholder:text-brand-text-muted/60"
                                placeholder="admin@rollking.in"
                            />
                        </div>
                    </label>

                    <label className="block">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-text-muted">
                            Password
                        </span>
                        <div className="group mt-2 flex items-center gap-3 rounded-md border border-brand-border bg-brand-dark px-3 transition-colors duration-200 focus-within:border-brand-primary">
                            <LockKeyhole size={16} className="shrink-0 text-brand-text-muted transition-colors duration-200 group-focus-within:text-brand-primary"/>
                            <input
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                type="password"
                                required
                                autoComplete="current-password"
                                className="w-full py-2.5 bg-transparent px-1 text-sm font-medium text-brand-text outline-none placeholder:text-brand-text-muted/60"
                                placeholder="••••••••"
                            />
                        </div>
                    </label>
                </div>

                {/* ---------- Error ---------- */}
                {error && (
                    <div className="mt-5 flex items-start gap-2 rounded-xl border border-brand-danger/30 bg-brand-danger/10 px-4 py-3 text-sm font-bold text-brand-danger">
                        <span className="mt-0.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-danger" />
                        {error}
                    </div>
                )}

                {/* ---------- Submit ---------- */}
                <button
                    type="submit"
                    disabled={loading}
                    className="rk-btn-primary mt-7 w-full text-sm font-bold uppercase tracking-wider disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none"
                >
                    {loading ? "Signing in..." : "Sign In"}
                </button>

                {/* ---------- Footer ---------- */}
                <p className="mt-6 text-center text-[11px] font-medium text-brand-text-muted">
                    Secured access · Roll King © {new Date().getFullYear()}
                </p>
            </form>
        </main>
    );
}