import React from "react";
import { Link } from "react-router-dom";
import {
    ShoppingCart,
    ArrowRight,
    Leaf,
    ShieldCheck,
    Heart,
    Crown,
} from "lucide-react";

const Hero = () => {
    const features = [
        {
            icon: Leaf,
            title: "Fresh",
            subtitle: "Ingredients",
        },
        {
            icon: ShieldCheck,
            title: "Hygienic",
            subtitle: "Food",
        },
        {
            icon: Heart,
            title: "Delicious",
            subtitle: "Rolls",
        },
        {
            icon: Crown,
            title: "King Size",
            subtitle: "Taste",
        },
    ];

    return (
        <section className="relative isolate overflow-hidden bg-brand-dark">
            <div className="pointer-events-none absolute -left-30 -top-25 h-87.5 w-87.5 rounded-full bg-[#f59e0b]/10 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-37.5 right-[25%] h-100 w-100 rounded-full bg-[#ea580c]/10 blur-[120px]" />
            <div
                className="pointer-events-none absolute inset-0 -z-10 opacity-100"
                style={{
                    backgroundImage: "linear-gradient(90deg, rgba(0,0,0,0.95) 10%, rgba(0,0,0,0.75) 45%, rgba(0,0,0,0.25) 100%), url('https://res.cloudinary.com/lyyvf2pr/image/upload/v1790329718/rollking_hero.jpg')",
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                }}
            />

            {/* MAIN HERO */}
            <div className="mx-auto grid min-h-100 max-w-7xl grid-cols-1 items-center px-6 py-6 sm:py-10 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 xl:min-h-150">
                <div className="relative z-10 max-w-162.5 text-center lg:text-left">
                    <h1 className="font-black uppercase leading-[0.85] tracking-[-0.045em]">
                        <span className="block font-serif text-[clamp(3.8rem,10vw,7.8rem)] text-white drop-shadow-[0_4px_15px_rgba(0,0,0,0.4)]">Roll</span>
                        <span className="relative inline-block font-serif text-[clamp(3.8rem,10vw,7.8rem)] text-brand-primary drop-shadow-[0_4px_15px_rgba(0,0,0,0.35)]">King</span>
                    </h1>


                    {/* TAGLINE */}
                    <div className="mt-3 flex items-center justify-center gap-3 lg:justify-start">
                        <span className="h-0.75 w-8 rounded-full bg-brand-primary sm:w-12" />
                        <p className="text-base md:text-lg font-medium italic text-white">
                            Har Bite, Ek King Size Taste!
                        </p>
                        <span className="h-0.75 w-8 rounded-full bg-brand-primary sm:w-12" />
                    </div>

                    {/* FEATURES */}
                    <div className="mx-auto mt-4 max-w-sm flex items-center justify-center sm:grid grid-cols-4 gap-x-4 gap-y-6 lg:mx-0 lg:mt-6">
                        {features.map((feature) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={feature.title}
                                    className="group flex flex-col items-center sm:items-start text-center"
                                >
                                    <Icon
                                        size={20}
                                        strokeWidth={1.5}
                                        className="text-white transition-all duration-300 group-hover:-translate-y-1 group-hover:text-brand-primary"
                                    />
                                    <p className="mt-2 text-[11px] sm:text-[12px] font-bold uppercase leading-tight text-white ">{feature.title}</p>
                                    <p className="text-[11px] font-semibold leading-tight text-white/80 sm:text-[12px]">{feature.subtitle}</p>
                                </div>
                            );
                        })}
                    </div>

                    {/* CTA */}
                    <div className="mt-6 flex justify-center lg:justify-start">
                        <Link
                            to="/menu"
                            className="group inline-flex items-center gap-2 rounded-md bg-brand-primary px-6 py-3 text-sm sm:text-base font-semibold text-black shadow-[0_12px_35px_rgba(250,204,21,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-brand-primary-hover hover:shadow-[0_16px_40px_rgba(250,204,21,0.3)]"
                        >
                            <ShoppingCart size={16} strokeWidth={2.5} className="transition-transform duration-300 group-hover:scale-110" />
                            <span>Order Now</span>
                            <ArrowRight size={16} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-x-1"/>
                        </Link>
                    </div>
                </div>

            </div>

             {/* MOBILE BOTTOM ACCENT */}
            <div className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-transparent via-brand-primary to-transparent opacity-80" />
        </section>
    );
};

export default Hero;