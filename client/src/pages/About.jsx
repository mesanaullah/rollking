import React from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Crown,
    Eye,
    Heart,
    Leaf,
    Rocket,
    ShieldCheck,
    ShoppingCart,
    Target,
    Users,
} from "lucide-react";

const About = () => {
    const values = [
        {
            icon: Leaf,
            title: "Fresh Ingredients",
            description: "Always Fresh, Always Tasty",
        },
        {
            icon: ShieldCheck,
            title: "Hygienic Food",
            description: "Prepared with Care",
        },
        {
            icon: Heart,
            title: "Great Taste",
            description: "Loved by Everyone",
        },
        {
            icon: Rocket,
            title: "Fast Delivery",
            description: "At Your Doorstep",
        },
    ];

    const reasons = [
        {
            icon: Crown,
            title: "Quality Food",
            description: "Made from fresh and premium ingredients",
        },
        {
            icon: Users,
            title: "Customer First",
            description: "Your satisfaction is our priority",
        },
        {
            icon: Rocket,
            title: "Fast & Reliable",
            description: "Quick delivery within 10 KM",
        },
        {
            icon: Heart,
            title: "Affordable Prices",
            description: "Great taste at pocket-friendly rates",
        },
    ];

    return (
        <main className="bg-brand-surface-soft">
            {/* =====================================================
          HERO
      ====================================================== */}

            <section className="relative min-h-97.5 overflow-hidden bg-brand-dark sm:min-h-117.5 lg:min-h-125">
                <div className="absolute inset-0 bg-[url('/about/about-hero.jpg')] bg-cover bg-center" />

                <div className="absolute inset-0 bg-black/60" />

                <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/65 to-black/20" />

                <div className="rk-container relative flex min-h-97.5 items-center sm:min-h-117.5 lg:min-h-125">
                    <div className="max-w-162.5">
                        <div className="flex items-center gap-3">
                            <Crown size={31} strokeWidth={1.8} className="fill-brand-primary text-brand-primary" />
                            <span className="h-0.75 w-12 rounded-full bg-brand-primary" />
                        </div>

                        <p className="mt-5 text-3xl font-black leading-none text-brand-text sm:text-4xl md:text-5xl">
                            About
                        </p>

                        <h1 className="mt-1 text-[clamp(3.4rem,9vw,6.8rem)] font-black uppercase leading-[0.85] tracking-tighter text-brand-text">
                            <span>Roll </span>
                            <span className="text-brand-primary">King</span>
                        </h1>

                        <div className="mt-5 flex items-center gap-3">
                            <span className="h-0.75 w-10 rounded-full bg-brand-primary sm:w-16" />

                            <p className="text-xl font-medium text-white sm:text-2xl md:text-3xl">
                                More Than Just Rolls,
                                <br />
                                It's a Feeling!
                            </p>
                        </div>
                    </div>

                    {/* Decorative side message */}
                    <div className="absolute bottom-10 left-8 hidden max-w-37.5 rotate-[-8deg] lg:block">
                        <Crown size={27} className="fill-brand-primary text-brand-primary" />

                        <p className="mt-2 font-serif text-3xl font-bold italic leading-tight text-brand-primary">
                            Good
                            <br />
                            Food
                            <br />
                            Good People
                        </p>

                        <span className="mt-2 block h-0.75 w-24 rotate-[-7deg] rounded-full bg-brand-primary" />
                    </div>
                </div>
            </section>

            {/* =====================================================
          OUR STORY
      ====================================================== */}

            <section className="rk-section-light">
                <div className="rk-container">
                    <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-10 xl:gap-14">
                        {/* Image */}
                        <div className="relative overflow-hidden rounded-2xl border border-brand-border-light shadow-[0_8px_25px_rgba(0,0,0,0.08)]">
                            <img src="/about/our-story.jpg" alt="Roll King restaurant" className="aspect-1.25/1 w-full object-cover transition-transform duration-500 hover:scale-[1.02]" />

                            <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />
                        </div>

                        {/* Content */}
                        <div>
                            <div className="flex items-center gap-3">
                                <Crown size={25} className="fill-brand-primary text-brand-primary" />

                                <span className="text-sm font-black uppercase tracking-wide text-brand-text-dark">
                                    Our Story
                                </span>

                                <span className="h-0.75 w-12 rounded-full bg-brand-primary" />
                            </div>

                            <h2 className="mt-4 text-3xl font-black leading-none tracking-tight text-brand-text-dark sm:text-4xl md:text-5xl">
                                From a Small Town
                                <br />
                                to Your Doorstep
                            </h2>

                            <div className="mt-5 space-y-4 text-sm leading-relaxed text-brand-text-dark/80 sm:text-base">
                                <p>
                                    Roll King started with a simple idea — to serve delicious,
                                    high-quality rolls, biryani, momos and more to the people of
                                    <strong> Simri Bakhtiyarpur.</strong>
                                </p>

                                <p>
                                    What began as a passion for food has now become a trusted
                                    name in the community, known for great taste, fresh
                                    ingredients and fast delivery.
                                </p>

                                <p>
                                    We believe food is not just about filling your stomach,
                                    it’s about bringing people together. Every roll we make is
                                    crafted with love, care and the finest ingredients, so you
                                    can enjoy a king-size taste in every bite.
                                </p>
                            </div>

                            <Link to="/menu" className="rk-btn-primary mt-6">
                                <span>Our Menu</span>
                                <ArrowRight size={20} strokeWidth={2.5} />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
          BRAND VALUES
      ====================================================== */}

            <section className="rk-section-dark">
                <div className="rk-container">
                    <div className="grid grid-cols-2 gap-0 lg:grid-cols-4">
                        {values.map((value, index) => {
                            const Icon = value.icon;

                            return (
                                <div key={value.title} className={`flex items-center gap-3 px-3 py-5 sm:px-6 lg:justify-center ${index > 0 ? "border-l border-brand-border" : ""}`}>
                                    <Icon size={42} strokeWidth={1.7} className="shrink-0 text-brand-primary" />

                                    <div>
                                        <h3 className="text-sm font-black text-brand-text sm:text-base">
                                            {value.title}
                                        </h3>

                                        <p className="mt-0.5 text-[11px] text-brand-text-muted sm:text-xs">
                                            {value.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* =====================================================
          WHY CHOOSE ROLL KING
      ====================================================== */}

            <section className="rk-section-cream">
                <div className="rk-container">
                    {/* Header */}
                    <div>
                        <div className="flex items-center gap-3">
                            <Crown size={24} className="fill-brand-primary text-brand-primary" />

                            <span className="text-sm font-black uppercase tracking-wide text-brand-text-dark">
                                Why Choose Roll King?
                            </span>

                            <span className="h-0.75 w-12 rounded-full bg-brand-primary" />
                        </div>

                        <h2 className="mt-3 text-3xl font-black leading-tight text-brand-text-dark sm:text-4xl md:text-5xl">
                            Because You Deserve the Best!
                        </h2>
                    </div>

                    {/* Cards */}
                    <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
                        {reasons.map((reason) => {
                            const Icon = reason.icon;

                            return (
                                <div key={reason.title} className="group rounded-2xl border border-brand-border-light bg-brand-surface px-4 py-6 text-center shadow-[0_5px_18px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)] sm:px-6 sm:py-7">
                                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-primary/10 transition-transform duration-300 group-hover:scale-110">
                                        <Icon size={30} strokeWidth={1.8} className="text-brand-primary-dark" />
                                    </div>

                                    <h3 className="mt-4 text-base font-black text-brand-text-dark sm:text-lg">
                                        {reason.title}
                                    </h3>

                                    <p className="mt-2 text-xs leading-relaxed text-brand-text-dark/70 sm:text-sm">
                                        {reason.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* =====================================================
          FOOD / CONNECTION BANNER
      ====================================================== */}

            <section className="rk-section-light">
                <div className="rk-container">
                    <div className="grid overflow-hidden rounded-2xl border border-brand-border-light bg-brand-dark shadow-[0_10px_30px_rgba(0,0,0,0.1)] lg:grid-cols-2">
                        {/* Image */}
                        <div className="relative min-h-70 overflow-hidden sm:min-h-90">
                            <img src="/about/about-food.jpg" alt="Roll King biryani" className="absolute inset-0 h-full w-full object-cover" />

                            <div className="absolute inset-0 bg-black/45" />

                            <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-10">
                                <Crown size={32} className="fill-brand-primary text-brand-primary" />

                                <h2 className="mt-3 max-w-sm font-serif text-3xl font-bold italic leading-tight text-white sm:text-4xl">
                                    More Than
                                    <br />
                                    Just Food
                                </h2>

                                <p className="mt-2 font-serif text-xl font-bold italic text-brand-primary sm:text-2xl">
                                    It’s a Connection!
                                </p>
                            </div>
                        </div>

                        {/* Vision Mission */}
                        <div className="flex flex-col justify-center bg-brand-surface px-6 py-9 sm:px-10 sm:py-12">
                            {/* Vision */}
                            <div className="flex gap-4">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-primary/20">
                                    <Eye size={28} strokeWidth={1.8} className="text-brand-primary-dark" />
                                </div>

                                <div>
                                    <div className="flex items-center gap-3">
                                        <h3 className="text-sm font-black uppercase text-brand-text-dark sm:text-base">
                                            Our Vision
                                        </h3>

                                        <span className="h-0.75 w-10 rounded-full bg-brand-primary" />
                                    </div>

                                    <p className="mt-2 text-sm leading-relaxed text-brand-text-dark/75 sm:text-base">
                                        To be the most loved food brand in our region, known for
                                        quality, taste and happiness in every meal.
                                    </p>
                                </div>
                            </div>

                            {/* Mission */}
                            <div className="mt-9 flex gap-4">
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-primary/20">
                                    <Target size={28} strokeWidth={1.8} className="text-brand-primary-dark" />
                                </div>

                                <div>
                                    <div className="flex items-center gap-3">
                                        <h3 className="text-sm font-black uppercase text-brand-text-dark sm:text-base">
                                            Our Mission
                                        </h3>

                                        <span className="h-0.75 w-10 rounded-full bg-brand-primary" />
                                    </div>

                                    <p className="mt-2 text-sm leading-relaxed text-brand-text-dark/75 sm:text-base">
                                        To serve delicious, hygienic and affordable food, creating
                                        a better and tastier community.
                                    </p>
                                </div>
                            </div>

                            {/* Decorative quote */}
                            <div className="mt-8 hidden text-right lg:block">
                                <p className="font-serif text-2xl font-bold italic leading-tight text-brand-text-muted">
                                    Good Food.
                                    <br />
                                    Good Mood.
                                    <br />
                                    <span className="text-brand-primary-dark">Roll Like a King!</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
          FINAL CTA
      ====================================================== */}

            <section className="bg-brand-dark px-5 py-12 sm:py-14">
                <div className="mx-auto max-w-3xl text-center">
                    <Crown size={35} className="mx-auto fill-brand-primary text-brand-primary" />

                    <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">
                        Ready for a King Size Taste?
                    </h2>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-brand-text-muted sm:text-base">
                        Fresh ingredients, bold flavours and delicious food delivered to
                        your doorstep.
                    </p>

                    <Link to="/menu" className="rk-btn-primary mt-6">
                        <ShoppingCart size={21} strokeWidth={2.4} />
                        Explore Our Menu
                        <ArrowRight size={20} strokeWidth={2.4} />
                    </Link>
                </div>
            </section>
        </main>
    );
};

export default About;