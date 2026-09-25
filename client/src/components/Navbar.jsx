import React, { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
    MapPin,
    ShoppingCart,
    MessageCircle,
    Menu,
    X,
    ChevronRight,
} from "lucide-react";
import { useCart } from "../context/CartContext";

const Navbar = ({
    deliveryLocation = "Simri Bakhtiyarpur",
    deliveryText = "Delivery under 10 KM",
    whatsappNumber = "916205381993",
}) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { itemsCount } = useCart();

    const navLinks = [
        { name: "Home", path: "/" },
        { name: "Menu", path: "/menu" },
        { name: "Orders", path: "/track-order", className:"sm:hidden" },
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact" },
    ];

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        "Hello, I want to know about Roll King."
    )}`;

    useEffect(() => {
        const handleEscape = (event) => event.key === "Escape" && setMobileMenuOpen(false);

        document.addEventListener("keydown", handleEscape);
        document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "";
        };
    }, [mobileMenuOpen]);

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#0d0d0d]/95 backdrop-blur-xl">
                <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    <Link
                        to="/"
                        className="group flex h-full shrink-0 items-center"
                        aria-label="Roll King Home"
                    >
                        <img
                            src="/rollking_logo.PNG"
                            alt="Roll King"
                            className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-17"
                        />
                    </Link>

                    {/* Desktop navigation */}
                    <nav className="hidden items-center gap-10 lg:flex">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className={({ isActive }) => `group relative flex h-18 items-center text-sm font-semibold transition-colors ${isActive ? "text-white" : "text-white hover:text-brand-primary"}`}
                            >
                                {({ isActive }) => (
                                    <>
                                        {link.name}
                                        <span className={`absolute bottom-4 left-0 h-0.5 rounded-full bg-brand-primary transition-all ${isActive ? "w-full" : "w-0 group-hover:w-full"}`} />
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Desktop right side */}
                    <a href="https://share.google/LkZ9u7ccZ724A49sn" className="hidden items-center gap-5 lg:flex group-hover:text-brand-primary-hover">
                        <div className="flex items-center gap-3">
                            <MapPin size={22} className="text-white" />
                            <div className="leading-tight">
                                <p className="whitespace-nowrap text-sm font-semibold text-white hover:text-brand-primary-hover">{deliveryLocation}</p>
                                <p className="mt-1 whitespace-nowrap text-[12px] text-white/75">({deliveryText})</p>
                            </div>
                        </div>

                        <Link
                            to="/cart"
                            aria-label="Shopping cart"
                            className="group relative flex h-12 w-12 items-center justify-center text-white"
                        >
                            <ShoppingCart size={25} className="group-hover:text-brand-primary" />
                            {itemsCount > 0 && (
                                <span className="absolute -right-1 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-danger px-1 text-[10px] font-bold text-white">
                                    {itemsCount > 99 ? "99+" : itemsCount}
                                </span>
                            )}
                        </Link>
                    </a>

                    {/* Mobile right side */}
                    <div className="ml-auto flex items-center gap-1 lg:hidden">
                        <Link
                            to="/cart"
                            className="relative flex h-11 w-11 items-center justify-center rounded-full text-white"
                        >
                            <ShoppingCart size={24} />
                            {itemsCount > 0 && (
                                <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-danger px-1 text-[10px] font-bold text-white">
                                    {itemsCount > 99 ? "99+" : itemsCount}
                                </span>
                            )}
                        </Link>

                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(true)}
                            className="flex h-11 w-11 items-center justify-center rounded-full text-white"
                        >
                            <Menu size={25} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile overlay */}
            <div className={`fixed inset-0 z-60 bg-black/70 backdrop-blur-sm transition-opacity lg:hidden ${mobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
                onClick={() => setMobileMenuOpen(false)}
            />

            {/* Mobile menu drawer */}
            <aside className={`fixed right-0 top-0 z-70 flex h-dvh w-[min(88vw,380px)] flex-col bg-brand-dark-soft shadow-2xl transition-transform duration-300 lg:hidden ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}`} >
                <div className="flex h-19 items-center justify-between border-b border-white/10 px-5">
                    <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                        <img
                            src="/rollking_logo.PNG"
                            alt="Roll King"
                            className="h-14 w-auto"
                        />
                    </Link>
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex h-10 w-10 items-center justify-center rounded-full text-white"
                    >
                        <X size={24} />
                    </button>
                </div>

                <nav className="mt-3 px-3">
                    <div className="space-y-1">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className={({ isActive }) => `flex items-center justify-between rounded-lg px-4 py-3.5 text-sm font-semibold ${isActive
                                    ? "bg-brand-primary text-black"
                                    : "text-white/90 hover:bg-white/5"
                                    }`
                                }
                            >
                                {link.name} <ChevronRight size={17} />
                            </NavLink>
                        ))}
                    </div>
                </nav>

                <div className="mt-auto border-t border-white/10 p-5">
                    <Link
                        to="/cart"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-between rounded-lg bg-white/5 px-4 py-3 text-white"
                    >
                        <span className="flex items-center gap-2">
                            <ShoppingCart size={19} /> Cart
                        </span>
                        <span className="rk-badge">{itemsCount}</span>
                    </Link>

                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 flex items-center justify-center gap-2 rounded-md bg-brand-success px-4 py-3 text-sm font-semibold text-white"
                    >
                        <MessageCircle size={16} />Chat on WhatsApp
                    </a>
                </div>
            </aside>
        </>
    );
};

export default Navbar;