import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, MapPin, } from "lucide-react";
import { FaInstagram, FaFacebook, FaYoutube, FaWhatsapp } from "react-icons/fa6";


const Footer = ({
    whatsappNumber = "9162083381993",
    phoneNumber = "+91 620 8338 1993",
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
    ];

    return (
        <footer className="relative overflow-hidden bg-[#090909] text-white">

            {/* TOP DECORATIVE STRIP */}
            <div className="h-0.5 w-full bg-white/10" />

            {/* Optional background glow */}
            <div className="pointer-events-none absolute -left-32 top-0 h-56 w-56 rounded-full bg-[#facc15]/5 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 bottom-0 h-56 w-56 rounded-full bg-[#facc15]/5 blur-3xl" />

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
                    <div className="border-t border-white/15 pt-7 text-center md:border-l md:border-t-0 md:pl-8 md:pt-0 md:text-left lg:min-h-40 lg:border-l lg:pl-10">
                        <h3 className="text-sm sm:text-base font-semibold text-white">Quick Links</h3>
                        <nav className="mt-3 flex flex-col gap-1.5">
                            {quickLinks.map((link, index) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`w-fit text-sm transition-colors duration-200 
                                        ${index === 0
                                            ? "font-semibold text-[#facc15]"
                                            : "text-white/90 hover:text-[#facc15]"
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    {/* CONTACT */}
                    <div className="border-t border-white/15 pt-7 text-center md:col-span-2 md:border-t md:pt-7 lg:col-span-1 lg:min-h-40 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 lg:text-left">
                        <h3 className="text-sm sm:text-base font-semibold text-white">Contact Us</h3>

                        <div className="mt-4 flex flex-col gap-5">
                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center justify-center gap-2 md:justify-start"
                            >
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0bbf55] text-white transition-transform duration-200 group-hover:scale-105">
                                    <FaWhatsapp size={20} strokeWidth={2} />
                                </span>
                                <span className="text-sm font-medium text-white transition-colors group-hover:text-[#facc15]">{phoneNumber}</span>
                            </a>

                            {/* Location */}
                            <div className="flex items-start justify-center gap-2 md:justify-start">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center text-white">
                                    <MapPin size={20} strokeWidth={2} />
                                </span>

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
                                href="#"
                                aria-label="Instagram"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white transition-all duration-200 hover:-translate-y-1 hover:text-[#facc15]"
                            >
                                <FaInstagram size={20} strokeWidth={2} />
                            </a>

                            <a
                                href="#"
                                aria-label="Facebook"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white transition-all duration-200 hover:-translate-y-1 hover:text-[#facc15]"
                            >
                                <FaFacebook size={20} strokeWidth={2} fill="currentColor" />
                            </a>

                            <a
                                href="#"
                                aria-label="YouTube"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white transition-all duration-200 hover:-translate-y-1 hover:text-[#facc15]"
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
                    <p className="text-center text-sm text-white/90 md:text-left">
                        © {year} Roll King. All Rights Reserved.
                    </p>

                    <div className='text-center text-sm text-white/90 hover:text-yellow-400'>
                        <a href="https://earthix.in" className='text-white/90 hover:text-yellow-400'>
                            Built By Earthix
                        </a>
                    </div>
                    <p className="text-center text-sm font-medium italic tracking-wide text-[#facc15] md:text-right">
                        Good Food&nbsp; | &nbsp;Good Mood&nbsp; | &nbsp;Roll Like a King!
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;