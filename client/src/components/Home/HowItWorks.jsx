import React from "react";
import { Link } from "react-router-dom";
import {
    ShoppingCart,
    FileText,
    Banknote,
    Bike,
    ArrowRight,
    Crown,
} from "lucide-react";

const HowItWorks = () => {
    const steps = [
        {
            number: "1",
            title: "Add to Cart",
            description: (
                <>
                    Choose your favourite
                    <br className="hidden sm:block" />
                    items from the menu
                </>
            ),
            icon: ShoppingCart,
        },
        {
            number: "2",
            title: "Enter Details",
            description: (
                <>
                    Fill your name, phone number
                    <br className="hidden sm:block" />
                    and delivery address
                    <br className="hidden sm:block" />
                    (Select your locality first)
                </>
            ),
            icon: FileText,
        },
        {
            number: "3",
            title: "Choose COD",
            description: (
                <>
                    Select Cash on Delivery
                    <br className="hidden sm:block" />
                    (COD) option
                </>
            ),
            icon: Banknote,
        },
        {
            number: "4",
            title: "Get It Delivered",
            description: (
                <>
                    Your delicious food will be
                    <br className="hidden sm:block" />
                    delivered within 1 hour!
                </>
            ),
            icon: Bike,
        },
    ];

    return (
        <section className="rk-section-cream relative overflow-hidden">
            {/* Decorative background */}
            <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-brand-primary/5 blur-3xl" />
            <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-brand-primary/5 blur-3xl" />

            <div className="rk-container relative py-6">
                <div className="mx-auto max-w-3xl text-center">
                    <div className="flex items-center justify-center gap-3">
                        <h2 className="text-3xl md:text-4xl font-black font-serif tracking-tight text-brand-text-dark">
                            How It Works?
                        </h2>
                    </div>
                    <p className="mt-2 text-sm sm:text-base font-medium text-brand-text-dark/80 ">Get your favorite foods in just a few simple steps!</p>
                </div>

                {/* Steps */}
                <div className="relative my-10 lg:my-12 max-w-7xl mx-auto">
                    <div className="pointer-events-none absolute left-[12%] right-[12%] top-25.75 hidden h-0.5 bg-brand-primary/30 lg:block" />
                    <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6 xl:gap-10">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            const isLast = index === steps.length - 1;

                            return (
                                <div key={step.number} className="relative">
                                    <div className="group relative flex h-auto sm:min-h-45 flex-col items-center rounded-xl border border-[#ebe6dc] bg-brand-surface px-4 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40">
                                        <div className="absolute -top-10.75 flex h-16 w-16 items-center justify-center rounded-full border-[7px] border-brand-surface-soft bg-brand-primary text-black transition-transform duration-300 group-hover:scale-105">
                                            <Icon size={24} strokeWidth={2} />
                                        </div>
                                        <h3 className="text-base  sm:text-lg font-bold leading-tight text-brand-text-dark">{step.number}. {step.title}</h3>
                                        <p className="mt-2 text-sm sm:text-base font-medium text-brand-text-dark/90">{step.description}</p>
                                    </div>

                                    {/* Mobile arrow */}
                                    {!isLast && (
                                        <div className="flex items-center justify-center lg:hidden">
                                            <ArrowRight size={24} strokeWidth={2} className="rotate-90 text-brand-primary" />
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* CTA */}
                <div className="flex justify-center">
                    <Link to="/menu" className="rk-btn-primary rounded-md text-sm font-semibold py-2.5  px-4 gap-1">
                        Order Now
                        <ArrowRight size={16} strokeWidth={2} />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;