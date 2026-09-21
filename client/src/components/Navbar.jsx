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

const Navbar = ({
    cartCount = 3,
    deliveryLocation = "Simri Bakhtiyarpur",
    deliveryText = "Delivery under 10 KM",
    whatsappNumber = "919999999999",
}) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Close mobile menu when pressing Escape
    useEffect(() => {
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setMobileMenuOpen(false);
            }
        };

        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    // Prevent body scrolling when mobile menu is open
    useEffect(() => {
        document.body.style.overflow = mobileMenuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileMenuOpen]);

    const navLinks = [
        {
            name: "Home",
            path: "/",
        },
        {
            name: "Menu",
            path: "/menu",
        },
        {
            name: "About",
            path: "/about",
        },
        {
            name: "Contact",
            path: "/contact",
        },
    ];

    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        "Hello, I want to know more about Roll King."
    )}`;

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#0d0d0d] backdrop-blur-xl">
                <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6">
                    <Link
                        to="/"
                        className="group flex h-full shrink-0 items-center"
                        aria-label="Roll King Home"
                    >
                        <img
                            src="/rollking_logo.PNG"
                            alt="Roll King"
                            className="h-14 sm:h-17 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                        <span className='ml-2 text-white text-lg sm:text-xl font-extrabold font-serif tracking-wider uppercase'>Roll King</span>
                    </Link>

                    {/* DESKTOP NAVIGATION */}
                    <nav className="hidden items-center gap-10 lg:flex">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className={
                                    ({ isActive }) =>
                                        `group relative flex h-18 items-center font-sans text-sm font-semibold transition-colors duration-200 
                                        ${isActive
                                            ? "text-white"
                                            : "text-white hover:text-yellow-400"
                                        }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {link.name}
                                        <span className={`absolute bottom-4 left-0 h-0.5 rounded-full bg-brand-primary transition-all duration-300 
                                            ${isActive
                                                ? "w-full opacity-100"
                                                : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                                            }`
                                        }
                                        />
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </nav>

                    {/* RIGHT DESKTOP SECTION */}
                    <div className="hidden items-center gap-5 lg:flex">
                        <div className="flex items-center gap-3">
                            <MapPin size={20} strokeWidth={2} className="shrink-0 text-white" />

                            <div className="leading-tight">
                                <p className="whitespace-nowrap text-sm font-semibold text-white">{deliveryLocation}</p>
                                <p className="mt-1 whitespace-nowrap text-[13px] font-medium text-white/75">({deliveryText})</p>
                            </div>
                        </div>

                        {/* Cart */}
                        <Link
                            to="/cart"
                            aria-label="Shopping cart"
                            className="group relative flex h-12 w-12 items-center justify-center text-white transition-transform duration-200 hover:scale-105"
                        >
                            <ShoppingCart size={24} strokeWidth={2} className="transition-colors group-hover:text-brand-primary" />
                            {cartCount > 0 && (
                                <span className="absolute -right-1 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-danger px-1.5 text-[12px] font-bold text-white shadow-lg">
                                    {cartCount > 99 ? "99+" : cartCount}
                                </span>
                            )}
                        </Link>
                    </div>

                    {/* MOBILE ACTIONS */}
                    <div className="ml-auto flex items-center gap-1 lg:hidden">
                        <Link
                            to="/cart"
                            aria-label="Shopping cart"
                            className="relative flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
                        >
                            <ShoppingCart size={24} strokeWidth={2} />
                            {cartCount > 0 && (
                                <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-danger px-1 text-[10px] font-bold text-white">
                                    {cartCount > 99 ? "99+" : cartCount}
                                </span>
                            )}
                        </Link>

                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(true)}
                            aria-label="Open menu"
                            aria-expanded={mobileMenuOpen}
                            className="flex h-11 w-11 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
                        >
                            <Menu size={24} strokeWidth={2} />
                        </button>
                    </div>
                </div>
            </header>

            {/* MOBILE MENU OVERLAY */}
            <div
                className={`fixed inset-0 z-60 bg-black/70 backdrop-blur-sm transition-all duration-300 lg:hidden 
                    ${mobileMenuOpen
                        ? "pointer-events-auto opacity-100"
                        : "pointer-events-none opacity-0"
                    }`
                }
                onClick={() => setMobileMenuOpen(false)}
            />

            {/* MOBILE MENU DRAWER */}
            <aside className={`fixed right-0 top-0 z-70 flex h-dvh w-[min(88vw,380px)] flex-col bg-brand-dark-soft shadow-2xl transition-transform duration-300 ease-out lg:hidden ${mobileMenuOpen ? "translate-x-0" : "translate-x-full"}`}
                aria-hidden={!mobileMenuOpen}
            >
                <div className="flex h-19 items-center justify-between border-b border-white/10 px-5">
                    <Link
                        to="/"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center"
                    >
                        <img
                            src="/rollking_logo.PNG"
                            alt="Roll King"
                            className="h-14.5 w-auto object-contain"
                        />
                    </Link>

                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen(false)}
                        aria-label="Close menu"
                        className="flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10"
                    >
                        <X size={24} />
                    </button>
                </div>


                {/* Navigation */}
                <nav className="mt-2 px-2">
                    <div className="space-y-1">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                onClick={() => setMobileMenuOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center justify-between rounded-md px-4 py-3 text-sm font-semibold transition-all ${isActive
                                        ? "bg-brand-primary text-black"
                                        : "text-white/90 hover:bg-white/5 hover:text-white"
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        <span>{link.name}</span>
                                        <ChevronRight
                                            size={19}
                                            className={
                                                isActive ? "text-black" : "text-white/40"
                                            }
                                        />
                                    </>
                                )}
                            </NavLink>
                        ))}


                        <NavLink
                            to="/cart"
                            onClick={() => setMobileMenuOpen(false)}
                            className={({ isActive }) =>
                                `flex items-center justify-between rounded-xl px-4 py-3.5 text-[16px] font-semibold transition-all ${isActive
                                    ? "bg-brand-primary text-black"
                                    : "text-white/80 hover:bg-white/5 hover:text-white"
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <div className="flex items-center gap-3">
                                        <ShoppingCart size={21} />
                                        <span>Cart</span>
                                    </div>

                                    {cartCount > 0 && (
                                        <span
                                            className={`flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-bold ${isActive
                                                ? "bg-black text-white"
                                                : "bg-brand-danger text-white"
                                                }`}
                                        >
                                            {cartCount > 99 ? "99+" : cartCount}
                                        </span>
                                    )}
                                </>
                            )}
                        </NavLink>
                    </div>
                </nav>


                {/* Location */}
                <div className="mt-auto mx-4 mb-4 rounded-xl border border-white/10 bg-white/4 p-4">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-primary/10">
                            <MapPin size={24} className="text-brand-primary" strokeWidth={2} />
                        </div>

                        <div>
                            <p className="text-sm font-bold text-white">{deliveryLocation}</p>
                            <p className="mt-1 text-xs text-white/60">{deliveryText}</p>
                        </div>
                    </div>
                </div>

                {/* WhatsApp */}
                {/* <div className="mt-auto border-t border-white/10 p-5">
                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center gap-3 rounded-2xl bg-[#0bbf55] px-4 py-4 text-white transition-colors hover:bg-[#09ad4e]"
                    >
                        <MessageCircle size={30} strokeWidth={2.2} />

                        <div className="leading-tight">
                            <p className="text-[15px] font-bold">Chat on WhatsApp</p>
                            <p className="mt-1 text-xs text-white/85">
                                For queries only
                            </p>
                        </div>
                    </a>
                </div> */}
            </aside>
        </>
    );
};

export default Navbar;