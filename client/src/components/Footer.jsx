import React from "react";
import { Link } from "react-router-dom";
import { Phone, MapPin, Mail } from "lucide-react";
import { FaInstagram, FaFacebook, FaYoutube, FaWhatsapp } from "react-icons/fa6";


const Footer = ({
    whatsappNumber = "916205381993",
    phoneNumber = "+91 6205 381 993",
    location = "Simri Bakhtiyarpur",
    deliveryText = "Delivery under 10 KM",
    year = new Date().getFullYear(),
}) => {
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        "Hello, I want to know more about Roll King."
    )}`;

    const quickLinks = [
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
        {
            name: "Track Order",
            path: "/track-order",
        },
        {
            name: "Admin",
            path: "https://rollking-admin.vercel.app",
        },
    ];

    return (
        <footer className="relative overflow-hidden bg-brand-dark text-white">

            {/* TOP DECORATIVE STRIP */}
            <div className="h-0.5 w-full bg-white/10" />

            {/* Optional background glow */}
            <div className="pointer-events-none absolute -left-32 top-0 h-56 w-56 rounded-full bg-brand-primary/5 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 bottom-0 h-56 w-56 rounded-full bg-brand-primary/5 blur-3xl" />

            {/* MAIN FOOTER */}
            <div className="relative mx-auto max-w-7xl px-6 py-6 sm:px-8 lg:py-8">
                <div className="grid grid-cols-1 gap-9 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1.45fr_1fr] lg:gap-0">
                    <div className="flex flex-col items-center text-center md:items-start md:text-left lg:pr-10">
                        <Link
                            to="/"
                            className="inline-flex transition-transform duration-300 hover:scale-[1.03]"
                        >
                            <img
                                src="/rollking_logo.PNG"
                                alt="Roll King"
                                className="h-26 sm:h-30 w-auto object-contain"
                            />
                        </Link>
                        <p className="mt-2 text-sm italic tracking-wide text-white/85">Har Bite, Ek King Size Taste!</p>
                    </div>

                    {/* QUICK LINKS */}
                    <div className="border-t sm:border-none border-white/15 pt-4 grid grid-cols-2 gap-x-8 sm:gap-x-12 lg:gap-x-16">
                        <div className="min-w-0">
                            <h3 className="mb-3 text-start text-sm font-semibold text-white sm:text-base">Quick Links</h3>

                            <div className="grid grid-cols-1 gap-y-1.5 sm:grid-cols-2 sm:gap-x-18">
                                {quickLinks.map((link, index) => (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        className={`w-full text-left text-sm transition-colors duration-200 ${index === 0
                                            ? "font-semibold text-brand-primary"
                                            : "text-white/90 hover:text-brand-primary"
                                            }`
                                        }
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        {/* Contact Us */}
                        <div className="sm:hidden min-w-0">
                            <h3 className="mb-3 text-start text-sm font-semibold text-white sm:text-base">Contact Us</h3>
                            <div className="space-y-2.5">
                                <a
                                    href="tel:+916205381993"
                                    className="group block text-left"
                                >
                                    <span className="text-sm font-medium text-white transition-colors group-hover:text-brand-primary">{phoneNumber}</span>
                                </a>

                                <a
                                    href="mailto:orders@rollking.in"
                                    className="group block text-left"
                                >
                                    <span className="text-sm font-medium text-white transition-colors group-hover:text-brand-primary">orders@rollking.in</span>
                                </a>

                                {/* Location */}
                                <div className="text-left">
                                    <p className="text-sm font-medium text-white">{location}</p>
                                    <p className="mt-0.5 text-xs text-white/80">({deliveryText})</p>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* CONTACT */}
                    <div className="hidden sm:block border-t border-white/15 pt-7 text-center md:col-span-2 md:border-t md:pt-7 lg:col-span-1 lg:min-h-40 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 lg:text-left">
                        <h3 className="text-sm sm:text-base font-semibold text-white">Contact Us</h3>

                        <div className="mt-4 flex flex-col gap-5">
                            <a
                                href="tel:+916205381993"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center justify-center gap-3 md:justify-start"
                            >
                                <Phone size={16} strokeWidth={2} />
                                <span className="text-sm font-medium text-white transition-colors group-hover:text-brand-primary">{phoneNumber}</span>
                            </a>

                            <a
                                href="mailto:orders@rollking.in"
                                className="group flex items-center justify-center gap-3 md:justify-start"
                            >
                                <Mail size={16} strokeWidth={2} />
                                <span className="text-sm font-medium text-white transition-colors group-hover:text-brand-primary">orders@rollking.in</span>
                            </a>

                            {/* Location */}
                            <div className="flex items-start justify-center gap-3 md:justify-start">
                                <MapPin size={18} strokeWidth={2} />
                                <div className="text-left">
                                    <p className="text-sm font-medium text-white">{location}</p>
                                    <p className="mt-0.5 text-xs text-white/80">({deliveryText})</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SOCIAL */}
                    <div className="border-t border-white/15 pt-7 text-center md:col-span-2 lg:col-span-1 lg:min-h-40 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 lg:text-left">
                        <h3 className="text-sm sm:text-base font-semibold text-white">Follow Us</h3>

                        <div className="mt-4 flex justify-center gap-7 md:justify-start">
                            <a
                                href="https://www.instagram.com/rollking.in?stkn=cmhweTN3eGZlMXR4"
                                aria-label="Instagram"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white transition-all duration-200 hover:-translate-y-1 hover:text-brand-primary"
                            >
                                <FaInstagram size={20} strokeWidth={2} />
                            </a>

                            <a
                                href="https://www.facebook.com/share/1J7oMys3zW"
                                aria-label="Facebook"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white transition-all duration-200 hover:-translate-y-1 hover:text-brand-primary"
                            >
                                <FaFacebook size={20} strokeWidth={2} fill="currentColor" />
                            </a>

                            <a
                                href="https://www.instagram.com/rollking.in?stkn=cmhweTN3eGZlMXR4"
                                aria-label="YouTube"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white transition-all duration-200 hover:-translate-y-1 hover:text-brand-primary"
                            >
                                <FaYoutube size={20} strokeWidth={1.8} fill="currentColor" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* DIVIDER */}
                <div className="my-8 h-px w-full bg-white/25" />

                {/* BOTTOM BAR */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="sm:hidden text-center text-sm font-medium italic tracking-wide text-brand-primary md:text-right">
                        Good Food&nbsp; | &nbsp;Good Mood&nbsp; | &nbsp;Roll Like a King!
                    </p>

                    <p className="text-center text-sm text-white/90 md:text-left">
                        © {year} Roll King. All Rights Reserved.
                    </p>

                    <div className='text-center text-sm text-white/90 hover:text-yellow-400'>
                        <a href="https://earthix.in" className='text-white/90 hover:text-yellow-400'>
                            Built By Earthix
                        </a>
                    </div>
                    <p className="hidden sm:block text-center text-sm font-medium italic tracking-wide text-brand-primary md:text-right">
                        Good Food&nbsp; | &nbsp;Good Mood&nbsp; | &nbsp;Roll Like a King!
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;