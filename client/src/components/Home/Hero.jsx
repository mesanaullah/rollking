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
        <section className="relative isolate overflow-hidden bg-[#090909]">

            {/* Warm background glow */}
            <div className="pointer-events-none absolute -left-30 -top-25 h-87.5 w-87.5 rounded-full bg-[#f59e0b]/10 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-37.5 right-[25%] h-100 w-100 rounded-full bg-[#ea580c]/10 blur-[120px]" />

            {/* Background image */}
            <div
                className="pointer-events-none absolute inset-0 -z-10 opacity-30"
                style={{
                    backgroundImage: "linear-gradient(90deg, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 45%, rgba(0,0,0,0.25) 100%), url('/hero-bg.jpg')",
                    backgroundPosition: "center",
                    backgroundSize: "cover",
                }}
            />

            {/* MAIN HERO */}
            <div className="mx-auto grid min-h-[calc(100svh-76px)] max-w-7xl grid-cols-1 items-center px-6 py-6 sm:py-10 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:px-10 xl:min-h-150">
                <div className="relative z-10 max-w-162.5 text-center lg:text-left">

                    {/* Small decorative crown */}
                    <div className="flex items-center justify-center gap-2 lg:justify-start">
                        <span className="h-0.75 w-10 rounded-full bg-[#facc15] sm:w-14" />
                        <Crown size={24} strokeWidth={2} className="fill-[#facc15] text-[#facc15]" />
                        <span className="h-0.75 w-10 rounded-full bg-[#facc15] sm:w-14" />
                    </div>

                    {/* TITLE */}
                    <h1 className="font-black uppercase leading-[0.85] tracking-[-0.045em]">
                        <span className="block font-serif text-[clamp(3.8rem,10vw,7.8rem)] text-white drop-shadow-[0_4px_15px_rgba(0,0,0,0.4)]">Roll</span>
                        <span className="relative inline-block font-serif text-[clamp(3.8rem,10vw,7.8rem)] text-[#facc15] drop-shadow-[0_4px_15px_rgba(0,0,0,0.35)]">King</span>
                    </h1>


                    {/* TAGLINE */}
                    <div className="mt-3 flex items-center justify-center gap-3 lg:justify-start">
                        <span className="h-0.75 w-8 rounded-full bg-[#facc15] sm:w-12" />
                        <p className="text-base md:text-lg font-medium italic text-white">
                            Har Bite, Ek King Size Taste!
                        </p>
                        <span className="h-0.75 w-8 rounded-full bg-[#facc15] sm:w-12" />
                    </div>

                    {/* FEATURES */}
                    <div className="mx-auto mt-4 grid max-w-sm grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4 lg:mx-0 lg:mt-6">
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
                                        className="text-white transition-all duration-300 group-hover:-translate-y-1 group-hover:text-[#facc15]"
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
                            className="group inline-flex items-center gap-2 rounded-md bg-[#facc15] px-6 py-3 text-sm sm:text-base font-semibold text-black shadow-[0_12px_35px_rgba(250,204,21,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#fbbf24] hover:shadow-[0_16px_40px_rgba(250,204,21,0.3)]"
                        >
                            <ShoppingCart size={16} strokeWidth={2.5} className="transition-transform duration-300 group-hover:scale-110" />
                            <span>Order Now</span>
                            <ArrowRight size={16} strokeWidth={2.5} className="transition-transform duration-300 group-hover:translate-x-1"/>
                        </Link>
                    </div>
                </div>

                {/* RIGHT FOOD IMAGE */}
                <div className="relative mt-12 flex min-h-75 items-center justify-center lg:mt-0 lg:min-h-125">
                   
                    <div className="absolute right-[5%] top-[20%] h-65 w-65 rounded-full bg-[#f97316]/20 blur-[80px] sm:h-95 sm:w-95" />
                    <div className="absolute left-[2%] top-[14%] z-20 hidden -rotate-12 sm:block">
                        <span className="font-serif text-[18px] italic text-white sm:text-[22px]">Spicy</span>
                        <span className="ml-2 text-white">↓</span>
                    </div>

                   {/* JUICY LABEL */}
                    <div className="absolute left-[27%] top-[3%] z-20 hidden rotate-[-5deg] sm:block">
                        <span className="font-serif text-[18px] italic text-white sm:text-[22px]">Juicy</span>
                        <div className="ml-5 h-8 w-px rotate-25 bg-white" />
                    </div>

                     {/* TASTY LABEL */}
                    <div className="absolute right-[6%] top-[11%] z-20 hidden rotate-[7deg] sm:block">
                        <span className="font-serif text-[18px] italic text-white sm:text-[22px]">Tasty</span>
                        <span className="ml-2 text-white">↓</span>
                    </div>

                    {/* FOOD IMAGE */}
                    <div className="relative z-10 w-full max-w-180">
                        <img
                            src="/hero-rolls.png"
                            alt="Delicious Roll King chicken rolls"
                            className="w-full object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.65)] transition-transform duration-700 hover:scale-[1.025]"
                        />
                    </div>

                    {/* BOTTOM SLOGAN */}
                    <div className="absolute bottom-[12%] left-[5%] z-20 hidden rotate-[-7deg] sm:block">
                        <p className="font-serif text-[20px] font-semibold italic leading-tight text-[#facc15] sm:text-[25px]">Good Food</p>
                        <p className="ml-5 font-serif text-[20px] font-semibold italic leading-tight text-white sm:text-[25px]">Good Mood</p>
                        <Crown size={25} className="absolute -right-8 bottom-0 fill-[#facc15] text-[#facc15]"/>
                    </div>
                </div>
            </div>

             {/* MOBILE BOTTOM ACCENT */}
            <div className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-transparent via-[#facc15] to-transparent opacity-80" />
        </section>
    );
};

export default Hero;