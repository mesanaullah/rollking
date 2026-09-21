import React from "react";
import { Crown, ArrowRight } from "lucide-react";

const BrandBanner = () => {
    return (
        <section className="relative overflow-hidden bg-brand-dark">
            <div className="absolute inset-0 bg-[url('/brand-banner-bg.jpg')] bg-cover bg-center" />
            <div className="absolute inset-0 bg-black/65" />
            <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/55 to-black/65" />
            <div className="pointer-events-none absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-brand-primary/10 blur-[90px]" />
            <div className="pointer-events-none absolute -right-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-brand-primary/10 blur-[90px]" />

            {/* Content */}
            <div className="rk-container relative">
                <div className="grid min-h-62.5 max-w-7xl mx-auto grid-cols-1 items-center gap-8 py-10 sm:py-12 lg:grid-cols-[0.8fr_1.5fr_0.9fr] lg:gap-8 lg:py-8">

                    {/* Left Quote */}
                    <div className="flex justify-center lg:justify-start">
                        <div className="relative max-w-75 rotate-[-4deg] text-center lg:text-left">
                            <Crown size={27} strokeWidth={1.8} className="absolute left-14.25 -top-6 sm:left-0 sm:-top-6 fill-brand-primary text-brand-primary" />
                            <p className="font-serif text-[25px] font-semibold italic leading-[1.05] text-brand-text sm:text-[30px]">Good</p>
                            <p className="font-serif text-[30px] font-semibold italic leading-[1.05] text-brand-text sm:text-[36px]">Food</p>

                            <div className="my-2 flex items-center justify-center gap-2 lg:justify-start">
                                <span className="h-0.5 w-24 -rotate-2 rounded-full bg-brand-primary sm:w-32" />
                            </div>

                            <p className="font-serif text-[29px] font-semibold italic leading-[1.05] text-brand-text sm:text-[35px]">
                                Good People
                            </p>
                        </div>
                    </div>

                    {/* Divider */}
                    {/* <div className="hidden lg:block h-36.26 w-px bg-white/25" /> */}

                    {/* Center Content */}
                    <div className="text-center lg:-ml-16 lg:text-left">
                        <h2 className="text-xl sm:text-2xl font-bold leading-tight text-brand-text ">
                            Serving Simri Bakhtiyarpur
                            <br />
                            with the Best Rolls!
                        </h2>

                        <p className="mx-auto mt-3 max-w-md text-sm font-medium leading-relaxed text-white/80 lg:mx-0">
                            Fresh ingredients, bold flavours and king size taste
                            <br className="hidden sm:block" />
                            because great food brings good people together.
                        </p>
                    </div>

                    {/* Right Message */}
                    <div className="flex justify-center lg:justify-end">
                        <div className="relative flex min-h-30 w-full max-w-sm items-center justify-center overflow-hidden bg-brand-primary px-4 py-5 text-center [clip-path:polygon(4%_8%,96%_0,100%_90%,8%_100%,0_18%)] sm:min-h-36 sm:max-w-87.5">
                            <div className="relative z-10 -rotate-2">
                                <p className="font-serif text-[25px] font-black italic leading-[1.05] text-black sm:text-[31px]">More Than</p>
                                <p className="font-serif text-[28px] font-black italic leading-[1.05] text-black sm:text-[34px]">Just Rolls</p>
                                <p className="mt-1 font-serif text-[22px] font-black italic leading-[1.05] text-black sm:text-[27px]">It's a Feeling!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom accent */}
            <div className="absolute bottom-0 left-0 h-0.5 w-full bg-brand-primary" />
        </section>
    );
};

export default BrandBanner;