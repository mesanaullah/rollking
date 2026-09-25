import React from "react";
import { Megaphone, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const DEFAULT_TICKER_MESSAGE = "Roll King is LIVE in Simri Baktiyarpur!  |  Order 2 PM-10 PM  |  Built by Earthix";

const AnnouncementTicker = ({ message = DEFAULT_TICKER_MESSAGE }) => {
    return (
        <div className="w-full overflow-hidden border-b border-brand-primary/20 bg-brand-dark-soft text-white">
            <div className="flex min-h-10 items-center">

                {/* <div className="relative z-10 flex shrink-0 items-center gap-2 bg-brand-primary px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] shadow-[8px_0_14px_rgba(0,0,0,0.08)] sm:px-5">
                    <Megaphone size={15} strokeWidth={2.2} />
                    <span>Notice</span>
                </div> */}

                {/* Moving area */}
                <div className="relative flex min-w-0 flex-1 overflow-hidden">
                    <div className="rk-ticker-track flex min-w-max items-center">
                        <div className="flex shrink-0 items-center gap-8 pr-8 text-xs font-medium sm:text-sm">
                            <span>{message}</span>
                            <span className="text-white/50">✦</span>

                            <Link
                                to="/menu"
                                className="inline-flex items-center gap-1.5 font-semibold text-white transition-opacity hover:opacity-80"
                            >
                                Order Now
                                <ArrowRight size={14} />
                            </Link>
                        </div>

                        {/* Duplicate for seamless loop */}
                        <div
                            aria-hidden="true"
                            className="flex shrink-0 items-center gap-8 pr-8 text-xs font-medium sm:text-sm"
                        >
                            <span>{message}</span>
                            <span className="text-white/50">✦</span>

                            <Link
                                to="/menu"
                                className="inline-flex items-center gap-1.5 font-bold text-white"
                            >
                                Order Now
                                <ArrowRight size={14} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnnouncementTicker;