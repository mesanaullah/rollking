import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Bike,
    CheckCircle2,
    Clock3,
    Crown,
    Heart,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Send,
    Utensils,
    User,
    ShoppingCart
} from "lucide-react";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        message: "",
    });

    const [submitted, setSubmitted] = useState(false);

    const deliveryAreas = [
        "Simri Bakhtiyarpur",
        "Kusmi",
        "Sarvela",
        "Paharpur",
        "Phensa",
    ];

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((current) => ({
            ...current,
            [name]: value,
        }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        console.log("Contact form:", formData);

        setSubmitted(true);

        setFormData({
            name: "",
            phone: "",
            email: "",
            message: "",
        });
    };

    return (
        <main className="bg-brand-surface-soft">
            {/* =====================================================
          HERO
      ====================================================== */}

            <section className="relative min-h-100 overflow-hidden bg-brand-dark sm:min-h-117.5 lg:min-h-125">
                <div className="absolute inset-0 bg-[url('/contact/contact-hero.jpg')] bg-cover bg-center" />

                <div className="absolute inset-0 bg-black/60" />

                <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/65 to-black/20" />

                <div className="mx-auto flex min-h-100 max-w-7xl items-center px-4 sm:min-h-117.5 sm:px-6 lg:min-h-125 lg:px-8">
                    <div className="relative z-10 w-full">
                        <div className="max-w-3xl">
                            <Crown size={35} strokeWidth={1.8} className="fill-brand-primary text-brand-primary sm:size-11" />

                            <h1 className="mt-4 text-5xl font-black uppercase leading-[0.85] tracking-[-0.04em] text-white sm:text-6xl md:text-7xl lg:text-[6rem]">
                                Contact <span className="text-brand-primary">Roll King</span>
                            </h1>

                            <div className="mt-5 flex items-center gap-3">
                                <span className="h-0.75 w-10 rounded-full bg-brand-primary sm:w-14" />

                                <p className="font-serif text-xl font-bold italic text-white sm:text-2xl md:text-3xl">
                                    We're Always Here for You!
                                </p>

                                <span className="h-0.75 w-10 rounded-full bg-brand-primary sm:w-14" />
                            </div>
                        </div>

                        {/* Hero highlights */}
                        <div className="mt-9 grid max-w-3xl grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
                            <div className="flex items-center gap-3">
                                <MessageCircle size={34} strokeWidth={1.8} className="shrink-0 text-brand-primary" />

                                <div>
                                    <p className="text-sm font-black text-white sm:text-base">
                                        Questions?
                                    </p>

                                    <p className="text-xs text-white/70 sm:text-sm">
                                        We're Happy to Help!
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Utensils size={34} strokeWidth={1.8} className="shrink-0 text-brand-primary" />

                                <div>
                                    <p className="text-sm font-black text-white sm:text-base">
                                        Feedback?
                                    </p>

                                    <p className="text-xs text-white/70 sm:text-sm">
                                        We Value Your Opinion!
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Heart size={34} strokeWidth={1.8} className="shrink-0 text-brand-primary" />

                                <div>
                                    <p className="text-sm font-black text-white sm:text-base">
                                        Suggestions?
                                    </p>

                                    <p className="text-xs text-white/70 sm:text-sm">
                                        Help Us Serve You Better!
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Decorative quote */}
                    <div className="absolute bottom-12 right-8 hidden max-w-45 rotate-[-7deg] text-center lg:block">
                        <Crown size={30} className="mx-auto fill-brand-primary text-brand-primary" />

                        <p className="mt-2 font-serif text-3xl font-bold italic leading-tight text-brand-primary">
                            Good Food
                            <br />
                            Good People
                        </p>

                        <span className="mx-auto mt-2 block h-0.75 w-28 rotate-[-5deg] rounded-full bg-brand-primary" />
                    </div>
                </div>
            </section>

            {/* =====================================================
          CONTACT SECTION
      ====================================================== */}

            <section className="py-8 sm:py-10 lg:py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-6 lg:grid-cols-2">
                        {/* =================================================
                CONTACT FORM
            ================================================== */}

                        <div className="rounded-2xl border border-brand-border-light bg-brand-surface p-5 shadow-[0_5px_20px_rgba(0,0,0,0.06)] sm:p-7 lg:p-8">
                            <div className="flex items-center gap-3">
                                <Crown size={27} strokeWidth={1.8} className="fill-brand-primary text-brand-primary" />

                                <h2 className="text-2xl font-black text-brand-text-dark sm:text-3xl">
                                    Send Us a Message
                                </h2>
                            </div>

                            <p className="mt-1 text-sm text-brand-text-dark/65 sm:text-base">
                                We'd love to hear from you!
                            </p>

                            {submitted ? (
                                <div className="mt-8 flex flex-col items-center justify-center rounded-2xl bg-brand-primary/10 px-6 py-12 text-center">
                                    <CheckCircle2 size={55} strokeWidth={1.7} className="text-brand-success" />

                                    <h3 className="mt-4 text-2xl font-black text-brand-text-dark">
                                        Message Sent!
                                    </h3>

                                    <p className="mt-2 max-w-sm text-sm text-brand-text-dark/70">
                                        Thank you for reaching out. We'll get back to you as soon
                                        as possible.
                                    </p>

                                    <button type="button" onClick={() => setSubmitted(false)} className="rk-btn-primary mt-5">
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                                    {/* Name */}
                                    <div>
                                        <label htmlFor="name" className="mb-1.5 flex items-center gap-2 text-sm font-bold text-brand-text-dark">
                                            <User size={17} />
                                            Your Name <span className="text-brand-danger">*</span>
                                        </label>

                                        <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} required placeholder="Enter your name" className="rk-input bg-white text-brand-text-dark" />
                                    </div>

                                    {/* Phone */}
                                    <div>
                                        <label htmlFor="phone" className="mb-1.5 flex items-center gap-2 text-sm font-bold text-brand-text-dark">
                                            <Phone size={17} />
                                            Phone Number <span className="text-brand-danger">*</span>
                                        </label>

                                        <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} required placeholder="Enter your phone number" className="rk-input bg-white text-brand-text-dark" />
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label htmlFor="email" className="mb-1.5 flex items-center gap-2 text-sm font-bold text-brand-text-dark">
                                            <Mail size={17} />
                                            Email <span className="text-xs font-normal text-brand-text-muted">(Optional)</span>
                                        </label>

                                        <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" className="rk-input bg-white text-brand-text-dark" />
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <label htmlFor="message" className="mb-1.5 flex items-center gap-2 text-sm font-bold text-brand-text-dark">
                                            <MessageCircle size={17} />
                                            Message <span className="text-brand-danger">*</span>
                                        </label>

                                        <textarea
                                            id="message"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows={5}
                                            maxLength={1000}
                                            placeholder="Type your message here..."
                                            className="rk-input min-h-32.5 resize-y bg-white text-brand-text-dark"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="rk-btn-primary w-full"
                                    >
                                        <Send size={19} strokeWidth={2.5} />
                                        Send Message
                                    </button>
                                </form>
                            )}
                        </div>

                        {/* =================================================
                GET IN TOUCH
            ================================================== */}

                        <div className="relative overflow-hidden rounded-2xl border border-brand-border-light bg-brand-surface p-5 shadow-[0_5px_20px_rgba(0,0,0,0.06)] sm:p-7 lg:p-8">
                            <div className="flex items-center gap-3">
                                <Crown size={27} strokeWidth={1.8} className="fill-brand-primary text-brand-primary" />

                                <h2 className="text-2xl font-black text-brand-text-dark sm:text-3xl">
                                    Get In Touch
                                </h2>
                            </div>

                            <div className="relative z-10 mt-7 space-y-6">
                                {/* Phone */}
                                <a href="tel:+9162083381993" className="group flex gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-black">
                                        <Phone size={24} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-black text-brand-text-dark sm:text-base">
                                            Call / WhatsApp
                                        </h3>

                                        <p className="mt-0.5 text-lg font-black text-brand-text-dark">
                                            +91 620 8338 1993
                                        </p>

                                        <p className="text-xs text-brand-text-dark/60 sm:text-sm">
                                            We're available from 10:00 AM to 11:00 PM
                                        </p>
                                    </div>
                                </a>

                                {/* WhatsApp */}
                                <a href="https://wa.me/9162083381993" target="_blank" rel="noreferrer" className="group flex gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-success text-white">
                                        <MessageCircle size={25} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-black text-brand-text-dark sm:text-base">
                                            Order on WhatsApp
                                        </h3>

                                        <p className="mt-0.5 text-lg font-black text-brand-text-dark">
                                            +91 620 8338 1993
                                        </p>

                                        <p className="text-xs text-brand-text-dark/60 sm:text-sm">
                                            Quick orders, faster response!
                                        </p>
                                    </div>
                                </a>

                                {/* Email */}
                                <a href="mailto:rollking.in@gmail.com" className="group flex gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-black">
                                        <Mail size={24} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-black text-brand-text-dark sm:text-base">
                                            Email Us
                                        </h3>

                                        <p className="mt-0.5 text-base font-black text-brand-text-dark sm:text-lg">
                                            rollking.in@gmail.com
                                        </p>

                                        <p className="text-xs text-brand-text-dark/60 sm:text-sm">
                                            We usually reply within 24 hours
                                        </p>
                                    </div>
                                </a>

                                {/* Address */}
                                <div className="flex gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-black">
                                        <MapPin size={24} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-black text-brand-text-dark sm:text-base">
                                            Visit Us
                                        </h3>

                                        <p className="mt-0.5 text-base font-black text-brand-text-dark sm:text-lg">
                                            Simri Bakhtiyarpur, Saharsa (Bihar)
                                        </p>

                                        <p className="text-xs text-brand-text-dark/60 sm:text-sm">
                                            PIN - 852127
                                        </p>
                                    </div>
                                </div>

                                {/* Hours */}
                                <div className="flex gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary text-black">
                                        <Clock3 size={24} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-black text-brand-text-dark sm:text-base">
                                            Working Hours
                                        </h3>

                                        <p className="mt-0.5 text-base font-bold text-brand-text-dark">
                                            Monday - Sunday
                                        </p>

                                        <p className="text-sm text-brand-text-dark/70">
                                            10:00 AM - 11:00 PM
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative quote */}
                            <div className="absolute bottom-5 right-4 hidden rotate-[-5deg] lg:block">
                                <Crown size={30} className="ml-auto fill-brand-primary text-brand-primary" />

                                <p className="mt-2 font-serif text-3xl font-bold italic leading-tight text-brand-text-dark">
                                    Good Food
                                    <br />
                                    Good
                                    <br />
                                    Conversations!
                                </p>

                                <span className="ml-auto mt-2 block h-0.75 w-28 rotate-[-5deg] rounded-full bg-brand-primary" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
          DELIVERY AREAS
      ====================================================== */}

            <section className="pb-8 sm:pb-10 lg:pb-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="overflow-hidden rounded-2xl bg-brand-surface p-5 shadow-[0_5px_20px_rgba(0,0,0,0.06)] sm:p-7 lg:p-8">
                        <div className="grid items-center gap-7 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
                            {/* Areas */}
                            <div>
                                <div className="flex items-center gap-3">
                                    <Bike size={35} strokeWidth={1.8} className="text-brand-primary-dark" />

                                    <div>
                                        <h2 className="text-2xl font-black text-brand-text-dark sm:text-3xl">
                                            We Deliver To
                                        </h2>

                                        <p className="text-sm font-medium text-brand-text-dark/70 sm:text-base">
                                            Fresh & Hot Food at Your Doorstep
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                                    {deliveryAreas.map((area, index) => (
                                        <div key={area} className={`flex items-center gap-2 rounded-xl border px-3 py-3 text-sm font-bold ${index === 0 ? "border-brand-primary bg-brand-primary/10 text-brand-text-dark" : "border-brand-border-light bg-white text-brand-text-dark"}`}>
                                            <MapPin size={17} className="shrink-0 text-brand-primary-dark" />
                                            <span>{area}</span>
                                        </div>
                                    ))}
                                </div>

                                <p className="mt-6 text-sm leading-relaxed text-brand-text-dark/70 sm:text-base">
                                    Currently, we deliver only within <strong>10 KM</strong> of
                                    Simri Bakhtiyarpur.
                                    <br />
                                    More areas will be added soon!
                                </p>
                            </div>

                            {/* Map */}
                            <div className="relative min-h-70 overflow-hidden rounded-2xl bg-[#eee9dc] sm:min-h-85">
                                <img src="/contact/delivery-map.jpg" alt="Roll King delivery areas map" className="absolute inset-0 h-full w-full object-cover" />

                                <div className="absolute inset-0 bg-brand-primary/5" />

                                <div className="absolute right-4 top-4 rotate-[-5deg] rounded-xl bg-brand-primary px-4 py-3 shadow-lg sm:right-6 sm:top-6">
                                    <p className="font-serif text-sm font-black italic leading-tight text-black sm:text-base">
                                        Serving
                                        <br />
                                        Our Local
                                        <br />
                                        Community
                                        <br />
                                        with Love!
                                    </p>
                                </div>

                                {/* Center marker */}
                                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                                    <MapPin size={46} fill="#ef2b2d" strokeWidth={1.5} className="mx-auto text-brand-danger drop-shadow-md" />

                                    <div className="mt-1 rounded-lg bg-white/90 px-3 py-1 shadow-md">
                                        <p className="text-xs font-black text-brand-text-dark sm:text-sm">
                                            Simri
                                            <br />
                                            Bakhtiyarpur
                                        </p>
                                    </div>
                                </div>

                                {/* Area markers */}
                                <div className="absolute left-[18%] top-[28%] flex flex-col items-center">
                                    <MapPin size={24} className="text-brand-primary-dark" />
                                    <span className="rounded bg-white/90 px-2 py-0.5 text-[10px] font-bold shadow">
                                        Kusmi
                                    </span>
                                </div>

                                <div className="absolute right-[18%] top-[30%] flex flex-col items-center">
                                    <MapPin size={24} className="text-brand-primary-dark" />
                                    <span className="rounded bg-white/90 px-2 py-0.5 text-[10px] font-bold shadow">
                                        Sarvela
                                    </span>
                                </div>

                                <div className="absolute bottom-[22%] left-[18%] flex flex-col items-center">
                                    <MapPin size={24} className="text-brand-primary-dark" />
                                    <span className="rounded bg-white/90 px-2 py-0.5 text-[10px] font-bold shadow">
                                        Phensa
                                    </span>
                                </div>

                                <div className="absolute bottom-[18%] right-[18%] flex flex-col items-center">
                                    <MapPin size={24} className="text-brand-primary-dark" />
                                    <span className="rounded bg-white/90 px-2 py-0.5 text-[10px] font-bold shadow">
                                        Paharpur
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
          SERVICE VALUES
      ====================================================== */}

            <section className="rk-section-dark py-5 sm:py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4">
                        <div className="flex items-center gap-3 px-3 py-3 sm:px-5 lg:justify-center">
                            <span className="text-3xl text-brand-primary">🍃</span>

                            <div>
                                <h3 className="text-sm font-black text-white sm:text-base">
                                    Fresh Ingredients
                                </h3>

                                <p className="text-[10px] text-brand-text-muted sm:text-xs">
                                    Always Fresh, Always Tasty
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 border-l border-brand-border px-3 py-3 sm:px-5 lg:justify-center">
                            <ShieldCheckIcon />

                            <div>
                                <h3 className="text-sm font-black text-white sm:text-base">
                                    Hygienic Food
                                </h3>

                                <p className="text-[10px] text-brand-text-muted sm:text-xs">
                                    Prepared with Care
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 border-t border-brand-border px-3 py-3 sm:border-l sm:px-5 lg:justify-center lg:border-t-0">
                            <Heart size={34} strokeWidth={1.8} className="shrink-0 text-brand-primary" />

                            <div>
                                <h3 className="text-sm font-black text-white sm:text-base">
                                    Great Taste
                                </h3>

                                <p className="text-[10px] text-brand-text-muted sm:text-xs">
                                    Loved by Everyone
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 border-l border-t border-brand-border px-3 py-3 sm:px-5 lg:justify-center lg:border-t-0">
                            <Bike size={35} strokeWidth={1.8} className="shrink-0 text-brand-primary" />

                            <div>
                                <h3 className="text-sm font-black text-white sm:text-base">
                                    Fast Delivery
                                </h3>

                                <p className="text-[10px] text-brand-text-muted sm:text-xs">
                                    Within 10 KM
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
          CTA
      ====================================================== */}

            <section className="bg-brand-dark px-5 py-12 text-center sm:py-14">
                <Crown size={34} className="mx-auto fill-brand-primary text-brand-primary" />

                <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
                    Good Food. Good Conversations.
                </h2>

                <p className="mx-auto mt-3 max-w-xl text-sm text-brand-text-muted sm:text-base">
                    Have a question, suggestion or simply craving your favourite roll?
                    We're always happy to hear from you.
                </p>

                <Link to="/menu" className="rk-btn-primary mt-6">
                    <ShoppingCart size={20} />
                    Order Now
                    <ArrowRight size={19} />
                </Link>
            </section>
        </main>
    );
};

const ShieldCheckIcon = () => {
    return (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-brand-primary">
                <span className="text-xs font-black text-brand-primary">✓</span>
            </div>
        </div>
    );
};

export default Contact;