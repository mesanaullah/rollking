import React, { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    ArrowRight,
    Bike,
    Check,
    CheckCircle2,
    Clock3,
    Crown,
    Download,
    FileText,
    Home,
    MapPin,
    MessageCircle,
    Navigation,
    Phone,
    Search,
    Share2,
    ShieldCheck,
    ShoppingBag,
    User,
    Truck,
} from "lucide-react";

const fallbackOrder = {
    orderId: "RK2510256842",
    orderTime: "25 Oct 2024, 06:42 PM",
    customer: {
        fullName: "Rahul Kumar",
        phone: "+91 98765 43210",
        locality: "Simri Bakhtiyarpur",
        address: "Ward No. 5, Near Post Office, Simri Bakhtiyarpur, Dist. Saharsa",
        deliveryType: "home",
    },
    items: [
        {
            id: "chicken-roll",
            name: "Chicken Roll",
            subtitle: "1 Pc",
            price: 60,
            quantity: 2,
            image: "/menu/rolls/chicken-roll.jpg",
        },
        {
            id: "chicken-momos-fried",
            name: "Chicken Momos (Fried)",
            subtitle: "10 Pcs",
            price: 70,
            quantity: 1,
            image: "/menu/momos/fried-momos.jpg",
        },
        {
            id: "chicken-biryani",
            name: "Chicken Biryani",
            subtitle: "1/2 Kg",
            price: 120,
            quantity: 1,
            image: "/menu/biryani/chicken-biryani.jpg",
        },
        {
            id: "cold-drink",
            name: "Cold Drink (Coke)",
            subtitle: "500 ml",
            price: 40,
            quantity: 1,
            image: "/menu/beverages/cold-drink.jpg",
        },
    ],
    itemsTotal: 350,
    deliveryCharge: 29.99,
    discount: 0,
    totalAmount: 379.99,
    paymentMethod: "COD",
};

const OrderSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const [trackingType, setTrackingType] = useState("orderId");
    const [trackingValue, setTrackingValue] = useState("");
    const [trackingMessage, setTrackingMessage] = useState("");

    const order = location.state?.order || fallbackOrder;

    const items = order.items || fallbackOrder.items;

    const itemsTotal = useMemo(() => {
        if (typeof order.itemsTotal === "number") {
            return order.itemsTotal;
        }

        return items.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );
    }, [items, order.itemsTotal]);

    const deliveryCharge =
        typeof order.deliveryCharge === "number"
            ? order.deliveryCharge
            : fallbackOrder.deliveryCharge;

    const discount =
        typeof order.discount === "number" ? order.discount : 0;

    const totalAmount =
        typeof order.totalAmount === "number"
            ? order.totalAmount
            : itemsTotal + deliveryCharge - discount;

    const customer = order.customer || fallbackOrder.customer;

    const handleTrackOrder = () => {
        if (!trackingValue.trim()) {
            setTrackingMessage(
                trackingType === "orderId"
                    ? "Please enter your Order ID."
                    : "Please enter your phone number."
            );
            return;
        }

        setTrackingMessage(
            `Tracking ${trackingType === "orderId" ? "Order ID" : "phone number"}: ${trackingValue}`
        );

        // Replace this with your actual tracking API.
        // navigate("/track-order", { state: { trackingValue, trackingType } });
    };

    const handleShare = async () => {
        const shareData = {
            title: "Roll King Order",
            text: `My Roll King order ${order.orderId} has been placed successfully.`,
            url: window.location.href,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else if (navigator.clipboard) {
                await navigator.clipboard.writeText(window.location.href);
                setTrackingMessage("Order page link copied.");
            }
        } catch {
            // User closed the share dialog.
        }
    };

    const handleDownload = () => {
        window.print();
    };

    return (
        <main className="bg-brand-surface-soft">
            {/* =====================================================
          SUCCESS HERO / CONFIRMATION
      ====================================================== */}

            <section className="relative overflow-hidden px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
                <div className="mx-auto max-w-7xl">
                    <div className="relative overflow-hidden rounded-[1.75rem] border border-brand-border-light bg-white shadow-[0_8px_35px_rgba(0,0,0,0.08)]">
                        {/* Decorative background */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,193,7,0.08),transparent_35%)]" />

                        <div className="absolute left-4 top-8 hidden -rotate-12 text-3xl text-brand-primary sm:block">
                            ✦
                        </div>

                        <div className="absolute left-[18%] top-20 hidden text-2xl text-brand-success sm:block">
                            •
                        </div>

                        <div className="absolute right-[25%] top-14 hidden rotate-12 text-2xl text-brand-primary sm:block">
                            ✦
                        </div>

                        <div className="absolute right-[17%] top-28 hidden text-3xl text-brand-danger sm:block">
                            •
                        </div>

                        <div className="relative px-4 py-8 text-center sm:px-8 sm:py-10 lg:px-12 lg:py-11">
                            {/* Success Icon */}
                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-success shadow-[0_8px_25px_rgba(22,163,74,0.18)] sm:h-24 sm:w-24">
                                <Check size={48} strokeWidth={3.5} className="text-white sm:h-14 sm:w-14" />
                            </div>

                            <h1 className="mt-5 text-3xl font-black tracking-tight text-brand-success sm:text-4xl lg:text-5xl">
                                Your Order Placed!
                            </h1>

                            <p className="mt-2 text-base font-medium text-brand-text-dark sm:text-lg">
                                Thank you for choosing Roll King.
                            </p>

                            <p className="mt-1 text-sm text-brand-text-dark/65 sm:text-base">
                                We are preparing your delicious food.
                            </p>

                            {/* Order Information */}
                            <div className="mx-auto mt-6 grid max-w-2xl overflow-hidden rounded-xl bg-brand-success/5 sm:grid-cols-2">
                                <div className="flex items-center gap-3 border-b border-brand-success/10 px-5 py-4 text-left sm:border-b-0 sm:border-r">
                                    <FileText size={28} className="shrink-0 text-brand-text-dark" />

                                    <div>
                                        <p className="text-xs text-brand-text-dark/60">
                                            Order ID
                                        </p>

                                        <p className="mt-0.5 text-base font-black text-brand-text-dark sm:text-lg">
                                            {order.orderId}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 px-5 py-4 text-left">
                                    <Clock3 size={28} className="shrink-0 text-brand-text-dark" />

                                    <div>
                                        <p className="text-xs text-brand-text-dark/60">
                                            Order Time
                                        </p>

                                        <p className="mt-0.5 text-sm font-black text-brand-text-dark sm:text-base">
                                            {order.orderTime || fallbackOrder.orderTime}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <p className="mx-auto mt-5 max-w-xl text-xs leading-relaxed text-brand-text-dark/60 sm:text-sm">
                                You will receive a confirmation call/message shortly.
                                <br className="hidden sm:block" />
                                Track your order using your Order ID or Phone Number.
                            </p>

                            {/* Track button */}
                            <button type="button" onClick={() => document.getElementById("track-order")?.scrollIntoView({ behavior: "smooth", block: "center" })} className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-brand-primary px-7 py-3 text-base font-black text-black shadow-[0_5px_18px_rgba(0,0,0,0.08)] transition-all hover:bg-brand-primary-hover sm:px-9 sm:py-3.5 sm:text-lg">
                                <Search size={21} />
                                Track Your Order
                                <ArrowRight size={21} />
                            </button>

                            {/* Secondary Actions */}
                            <div className="mt-4 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-4">
                                <Link to="/" className="flex min-w-40 items-center justify-center gap-2 rounded-lg border border-brand-border-light bg-white px-4 py-2.5 text-sm font-black text-brand-text-dark transition-colors hover:border-brand-primary hover:bg-brand-primary/5">
                                    <Home size={17} />
                                    Back to Home
                                </Link>

                                <button type="button" onClick={handleDownload} className="flex min-w-35 items-center justify-center gap-2 rounded-lg border border-brand-border-light bg-white px-4 py-2.5 text-sm font-black text-brand-text-dark transition-colors hover:border-brand-primary hover:bg-brand-primary/5">
                                    <Download size={17} />
                                    Download
                                </button>

                                <button type="button" onClick={handleShare} className="flex min-w-35 items-center justify-center gap-2 rounded-lg border border-brand-border-light bg-white px-4 py-2.5 text-sm font-black text-brand-text-dark transition-colors hover:border-brand-primary hover:bg-brand-primary/5">
                                    <Share2 size={17} />
                                    Share
                                </button>
                            </div>

                            {/* Right decorative text */}
                            <div className="absolute bottom-7 right-4 hidden rotate-[-5deg] text-center lg:block">
                                <Crown size={26} className="mx-auto fill-brand-primary text-brand-primary" />

                                <p className="mt-1 font-serif text-2xl font-bold italic leading-tight text-brand-success">
                                    Good Food
                                    <br />
                                    Good Mood!
                                </p>

                                <span className="mx-auto mt-2 block h-0.75 w-28 rotate-[-5deg] rounded-full bg-brand-primary" />
                            </div>

                            <div className="absolute bottom-5 left-5 hidden rotate-[-7deg] font-serif text-2xl font-bold italic text-brand-text-dark lg:block">
                                Roll
                                <br />
                                Eat
                                <br />
                                Repeat!
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
          ORDER DETAILS
      ====================================================== */}

            <section className="pb-7 sm:pb-9">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid items-start gap-5 lg:grid-cols-2">
                        {/* =================================================
                ORDER SUMMARY
            ================================================== */}

                        <section className="rounded-2xl border border-brand-border-light bg-white p-5 shadow-[0_4px_18px_rgba(0,0,0,0.05)] sm:p-6">
                            <div className="flex items-center gap-3">
                                <FileText size={27} className="text-brand-text-dark" />

                                <h2 className="text-xl font-black text-brand-text-dark sm:text-2xl">
                                    Order Summary
                                </h2>
                            </div>

                            <div className="mt-5 divide-y divide-brand-border-light">
                                {items.map((item) => (
                                    <div key={item.id} className="flex items-center gap-3 py-3 first:pt-0">
                                        <img src={item.image} alt={item.name} className="h-14 w-14 shrink-0 rounded-lg object-cover sm:h-16 sm:w-16" />

                                        <div className="min-w-0 flex-1">
                                            <h3 className="truncate text-sm font-black text-brand-text-dark sm:text-base">
                                                {item.name}
                                            </h3>

                                            <p className="mt-0.5 text-xs text-brand-text-dark/60">
                                                {item.subtitle}
                                            </p>
                                        </div>

                                        <p className="shrink-0 text-sm font-black text-brand-text-dark sm:text-base">
                                            ₹{(item.price * item.quantity).toFixed(0)}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-3 space-y-3 border-t border-brand-border-light pt-4">
                                <SummaryRow label="Items Total" value={`₹${itemsTotal.toFixed(2)}`} />

                                <SummaryRow label="Delivery Charge" value={`₹${deliveryCharge.toFixed(2)}`} />

                                <SummaryRow label="Discount" value={`- ₹${discount.toFixed(2)}`} positive />

                                <div className="flex items-center justify-between border-t border-brand-border-light pt-4">
                                    <span className="text-base font-black text-brand-text-dark sm:text-lg">
                                        Total Paid ({order.paymentMethod || "COD"})
                                    </span>

                                    <span className="text-2xl font-black text-brand-danger sm:text-3xl">
                                        ₹{totalAmount.toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </section>

                        {/* =================================================
                DELIVERY DETAILS
            ================================================== */}

                        <section className="rounded-2xl border border-brand-border-light bg-white p-5 shadow-[0_4px_18px_rgba(0,0,0,0.05)] sm:p-6">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <MapPin size={28} className="text-brand-text-dark" />

                                    <h2 className="text-xl font-black text-brand-text-dark sm:text-2xl">
                                        Delivery Details
                                    </h2>
                                </div>

                                <span className="flex items-center gap-1.5 rounded-lg bg-brand-primary px-3 py-2 text-xs font-black text-black">
                                    <Bike size={17} />
                                    Preparing Your Order
                                </span>
                            </div>

                            <div className="mt-5 space-y-4">
                                <DeliveryDetail icon={User} value={customer.fullName} />

                                <DeliveryDetail icon={Phone} value={customer.phone} />

                                <DeliveryDetail icon={MapPin} value={customer.locality} />

                                <DeliveryDetail icon={Home} value={customer.address} />

                                <DeliveryDetail icon={Truck} value={customer.deliveryType === "pickup" ? "Self Pickup" : "Home Delivery"} />

                                <div className="border-t border-brand-border-light pt-4">
                                    <div className="flex items-start gap-3">
                                        <Clock3 size={21} className="mt-0.5 shrink-0 text-brand-text-dark" />

                                        <div>
                                            <p className="text-xs text-brand-text-dark/60">
                                                Estimated Delivery Time
                                            </p>

                                            <p className="mt-0.5 text-lg font-black text-brand-success">
                                                {customer.deliveryType === "pickup" ? "15–20 Minutes" : "25–35 Minutes"}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative delivery bag */}
                            <div className="mt-4 hidden justify-end lg:flex">
                                <div className="rounded-xl bg-brand-primary/10 px-5 py-3 text-center">
                                    <ShoppingBag size={42} className="mx-auto text-brand-text-dark" />

                                    <p className="mt-1 font-serif text-sm font-bold italic text-brand-text-dark">
                                        Fresh Food
                                        <br />
                                        Happier Mood!
                                    </p>
                                </div>
                            </div>
                        </section>
                    </div>

                    {/* =================================================
              TRACK ORDER
          ================================================== */}

                    <section id="track-order" className="mt-5 rounded-2xl border border-brand-border-light bg-white p-5 shadow-[0_4px_18px_rgba(0,0,0,0.05)] sm:p-6">
                        <div className="flex items-center gap-3">
                            <Search size={27} className="text-brand-text-dark" />

                            <h2 className="text-xl font-black text-brand-text-dark sm:text-2xl">
                                Track Your Order
                            </h2>
                        </div>

                        <div className="mt-4 flex border-b border-brand-border-light">
                            <button type="button" onClick={() => { setTrackingType("orderId"); setTrackingMessage(""); }} className={`relative px-4 pb-3 text-sm font-black ${trackingType === "orderId" ? "text-brand-text-dark" : "text-brand-text-dark/50"}`}>
                                By Order ID

                                {trackingType === "orderId" && (
                                    <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-brand-primary" />
                                )}
                            </button>

                            <button type="button" onClick={() => { setTrackingType("phone"); setTrackingMessage(""); }} className={`relative px-4 pb-3 text-sm font-black ${trackingType === "phone" ? "text-brand-text-dark" : "text-brand-text-dark/50"}`}>
                                By Phone Number

                                {trackingType === "phone" && (
                                    <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-brand-primary" />
                                )}
                            </button>
                        </div>

                        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                            <input type={trackingType === "phone" ? "tel" : "text"} value={trackingValue} onChange={(event) => { setTrackingValue(event.target.value); setTrackingMessage(""); }} placeholder={trackingType === "orderId" ? "Enter your Order ID (e.g. RK2510256842)" : "Enter your phone number"} className="rk-input min-w-0 flex-1 bg-white text-brand-text-dark" />

                            <button type="button" onClick={handleTrackOrder} className="flex items-center justify-center gap-2 rounded-lg bg-brand-primary px-7 py-3 font-black text-black transition-colors hover:bg-brand-primary-hover">
                                Track
                                <ArrowRight size={18} />
                            </button>
                        </div>

                        {trackingMessage ? (
                            <p className="mt-3 flex items-center gap-2 text-xs font-medium text-brand-text-dark/65">
                                <CheckCircle2 size={15} className="text-brand-success" />
                                {trackingMessage}
                            </p>
                        ) : (
                            <p className="mt-3 flex items-center gap-2 text-xs text-brand-text-dark/60">
                                <ShieldCheck size={15} />
                                Track your order anytime to know the latest status.
                            </p>
                        )}
                    </section>

                    {/* =================================================
              CRAVING AGAIN
          ================================================== */}

                    <section className="relative mt-5 overflow-hidden rounded-2xl bg-brand-primary/10">
                        <div className="grid items-center gap-5 p-5 sm:p-7 lg:grid-cols-[270px_1fr_280px] lg:px-8">
                            <div className="hidden lg:block">
                                <img src="/home/roll-king-rolls.png" alt="Roll King food" className="h-37.5 w-full object-contain" />
                            </div>

                            <div className="text-center lg:text-left">
                                <div className="flex items-center justify-center gap-2 lg:justify-start">
                                    <Crown size={25} className="fill-brand-primary text-brand-primary" />

                                    <span className="text-xs font-black uppercase tracking-wide text-brand-text-dark">
                                        Roll King
                                    </span>
                                </div>

                                <h2 className="mt-1 text-2xl font-black text-brand-text-dark sm:text-3xl">
                                    Craving Again?
                                </h2>

                                <p className="mt-1 text-sm text-brand-text-dark/70">
                                    Explore more delicious items on our menu.
                                </p>

                                <Link to="/menu" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-brand-primary px-5 py-3 text-sm font-black text-black transition-colors hover:bg-brand-primary-hover">
                                    Order More Food
                                    <ArrowRight size={18} />
                                </Link>
                            </div>

                            <div className="border-t border-brand-primary/20 pt-5 lg:border-l lg:border-t-0 lg:pl-7">
                                <div className="grid grid-cols-1 gap-3">
                                    <FeatureLine icon={LeafIcon} text="Fresh Ingredients" />

                                    <FeatureLine icon={ShieldCheck} text="Hygienic Food" />

                                    <FeatureLine icon={HeartIcon} text="Loved by Everyone" />
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </section>

            {/* =====================================================
          SERVICE BAR
      ====================================================== */}

            <ServiceBar />
        </main>
    );
};

/* ============================================================
   SUMMARY ROW
============================================================ */

const SummaryRow = ({ label, value, positive = false }) => {
    return (
        <div className="flex items-center justify-between text-sm">
            <span className="text-brand-text-dark">{label}</span>

            <span className={`font-bold ${positive ? "text-brand-success" : "text-brand-text-dark"}`}>
                {value}
            </span>
        </div>
    );
};

/* ============================================================
   DELIVERY DETAIL
============================================================ */

const DeliveryDetail = ({ icon: Icon, value }) => {
    return (
        <div className="flex items-start gap-3">
            <Icon size={21} className="mt-0.5 shrink-0 text-brand-text-dark" />

            <p className="text-sm leading-relaxed text-brand-text-dark sm:text-base">
                {value}
            </p>
        </div>
    );
};

/* ============================================================
   FEATURE LINE
============================================================ */

const FeatureLine = ({ icon: Icon, text }) => {
    return (
        <div className="flex items-center gap-3">
            <Icon size={23} strokeWidth={1.8} className="text-brand-success" />

            <span className="text-sm font-medium text-brand-text-dark">
                {text}
            </span>
        </div>
    );
};

/* ============================================================
   SIMPLE ICONS
============================================================ */

const LeafIcon = ({ size = 23, ...props }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
        <path d="M20.5 3.5C12 3.7 5.3 7.4 4.1 13.2c-.7 3.2 1.3 6.2 4.4 6.5 5.7.5 9.9-6.2 12-16.2Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M4.5 20.5c2.7-4.1 6.2-7.1 10.5-9.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
);

const HeartIcon = ({ size = 23, ...props }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" {...props}>
        <path d="M20.8 8.9c0 5.2-8.8 10.1-8.8 10.1S3.2 14.1 3.2 8.9C3.2 6.2 5.1 4.5 7.5 4.5c1.5 0 2.8.8 3.5 2 0.7-1.2 2-2 3.5-2 2.4 0 4.3 1.7 4.3 4.4Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

/* ============================================================
   SERVICE BAR
============================================================ */

const ServiceBar = () => {
    return (
        <section className="rk-section-dark py-5 sm:py-6">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4">
                    <ServiceItem icon="🍃" title="Fresh Ingredients" description="Always Fresh, Always Tasty" />

                    <ServiceItem icon={<ShieldCheck size={34} strokeWidth={1.8} />} title="Hygienic Food" description="Prepared with Care" bordered />

                    <ServiceItem icon={<HeartIcon size={35} />} title="Great Taste" description="Loved by Everyone" borderedTop />

                    <ServiceItem icon={<Bike size={35} strokeWidth={1.8} />} title="Fast Delivery" description="Under 10 KM" bordered borderedTop />
                </div>
            </div>
        </section>
    );
};

const ServiceItem = ({
    icon,
    title,
    description,
    bordered = false,
    borderedTop = false,
}) => {
    return (
        <div className={`flex items-center gap-3 px-3 py-3 sm:px-5 lg:justify-center ${bordered ? "border-l border-brand-border" : ""} ${borderedTop ? "border-t border-brand-border sm:border-l lg:border-t-0" : ""}`}>
            {typeof icon === "string" ? (
                <span className="shrink-0 text-3xl">{icon}</span>
            ) : (
                <span className="shrink-0 text-brand-primary">{icon}</span>
            )}

            <div>
                <h3 className="text-sm font-black text-white sm:text-base">
                    {title}
                </h3>

                <p className="text-[10px] text-brand-text-muted sm:text-xs">
                    {description}
                </p>
            </div>
        </div>
    );
};

export default OrderSuccess;