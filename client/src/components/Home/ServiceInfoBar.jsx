import React from "react";
import {
    Bike,
    Gift,
    Clock3,
} from "lucide-react";

const ServiceInfoBar = () => {
    const services = [
        {
            icon: Bike,
            title: "Delivery Available",
            lines: ["Under 10 KM from", "Simri Bakhtiyarpur"],
        },
        {
            icon: Gift,
            title: "Free Delivery",
            lines: ["on orders above", "₹299"],
            free: true,
        },
        {
            icon: Bike,
            title: "₹49 Delivery Charge",
            lines: ["on orders below", "₹299"],
        },
        {
            icon: Clock3,
            title: "Service Hours",
            lines: ["2:00 PM - 10:00 PM", "(Everyday)"],
        },
    ];

    return (
        <section className="bg-brand-surface-soft px-3 py-3 sm:px-5 sm:py-4">
            <div className="mx-auto max-w-7xl overflow-hidden rounded-lg border border-[#e9e2d4] bg-brand-surface">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                    {services.map((service, index) => {
                        const Icon = service.icon;

                        return (
                            <div
                                key={service.title}
                                className={` flex min-h-26.25 items-center gap-4 px-6 py-5 sm:px-8
                                    ${index !== 0
                                        ? "border-t border-brand-border-light md:border-l md:border-t-0"
                                        : ""
                                    }
                                 `}
                            >
                                <div className="flex h-14.5 w-14.5 shrink-0 items-center justify-center">
                                    {service.free ? (
                                        <div className="relative flex h-13.5 w-18.5 items-center justify-center rounded-md bg-[#ef2020] shadow-sm">
                                            <div className="absolute -left-3 text-[#f4a900]">
                                                <span className="text-[22px] font-black">≡</span>
                                            </div>

                                            <div className="text-center leading-none">
                                                <span className="block text-[19px] font-bold text-[#ffd21c]">
                                                    FREE
                                                </span>

                                                <span className="block text-[9px] font-bold text-white">
                                                    DELIVERY
                                                </span>
                                            </div>
                                        </div>
                                    ) : (
                                        <Icon
                                            size={50}
                                            strokeWidth={1.8}
                                            className="text-brand-orange"
                                        />
                                    )}
                                </div>

                                {/* Text */}
                                <div className="min-w-0">
                                    <h3 className="text-[14px] sm:text-[16px] font-extrabold leading-tight text-brand-dark">
                                        {service.title}
                                    </h3>

                                    <div className="mt-1">
                                        {service.lines.map((line, lineIndex) => (
                                            <p
                                                key={line}
                                                className={`leading-tight text-[#303030] ${service.title === "Service Hours" &&
                                                    lineIndex === 0
                                                    ? "font-bold"
                                                    : "font-medium"
                                                    }`
                                                }
                                            >
                                                <span className="text-[14px] sm:text-[15px]">{line}</span>
                                            </p>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default ServiceInfoBar;