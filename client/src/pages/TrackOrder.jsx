import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowRight,
    Bike,
    Check,
    CheckCircle2,
    ChevronRight,
    Clock3,
    Crown,
    Home,
    MapPin,
    PackageCheck,
    Phone,
    Search,
    ShoppingBag,
    Store,
    Truck,
    User,
} from "lucide-react";

const mockOrder = {
    orderId: "RK2510256842",
    orderTime: "25 Oct 2024, 06:42 PM",
    status: "out-for-delivery",
    placedTime: "06:42 PM",
    deliveryTime: "07:10 PM",
};

const orderHistory = [
    {
        id: "RK2510245631",
        date: "24 Oct 2024, 01:15 PM",
        items: "Chicken Roll, French Fries",
        itemCount: "2 items",
        amount: 190,
        status: "Delivered",
        image: "/menu/rolls/chicken-roll.jpg",
    },
    {
        id: "RK2510234489",
        date: "23 Oct 2024, 08:20 PM",
        items: "Veg Momos, Cold Drink",
        itemCount: "2 items",
        amount: 110,
        status: "Delivered",
        image: "/menu/momos/veg-momos.jpg",
    },
    {
        id: "RK2510223910",
        date: "22 Oct 2024, 07:05 PM",
        items: "Chicken Biryani",
        itemCount: "1 item",
        amount: 120,
        status: "Delivered",
        image: "/menu/biryani/chicken-biryani.jpg",
    },
];

const TrackOrder = () => {
    const navigate = useNavigate();

    const [searchValue, setSearchValue] = useState("");
    const [searched, setSearched] = useState(true);
    const [searchError, setSearchError] = useState("");

    const [activeOrder, setActiveOrder] = useState(mockOrder);

    const handleTrackOrder = () => {
        const value = searchValue.trim();

        if (!value) {
            setSearchError("Please enter your Order ID or phone number.");
            return;
        }

        setSearchError("");
        setSearched(true);

        /*
          Replace this with your real API:
    
          const response = await ordersApi.track({
            search: value,
          });
    
          setActiveOrder(response.order);
        */
    };

    const currentStatus = useMemo(() => {
        switch (activeOrder.status) {
            case "placed":
                return {
                    label: "Order Placed",
                    message: "Your order has been received and is being prepared.",
                };

            case "preparing":
                return {
                    label: "Preparing Your Order",
                    message: "Our kitchen is preparing your delicious food.",
                };

            case "out-for-delivery":
                return {
                    label: "Out for Delivery",
                    message:
                        "Your order is out for delivery! Our delivery partner is on the way to your location. You'll receive a call shortly.",
                };

            case "delivered":
                return {
                    label: "Delivered",
                    message: "Your order has been delivered. Enjoy your meal!",
                };

            default:
                return {
                    label: "Order Placed",
                    message: "Your order has been received.",
                };
        }
    }, [activeOrder.status]);

    const getStepState = (step) => {
        const orderStatus = activeOrder.status;

        const statusOrder = {
            placed: 1,
            preparing: 1,
            "out-for-delivery": 2,
            delivered: 3,
        };

        const currentStep = statusOrder[orderStatus] || 1;

        if (step < currentStep) return "completed";
        if (step === currentStep) return "active";

        return "pending";
    };

    return (
        <main className="bg-brand-surface-soft">
            {/* =====================================================
          HERO
      ====================================================== */}

            <section className="relative min-h-57.5 overflow-hidden bg-brand-dark sm:min-h-67.5 lg:min-h-71.25">
                <div className="absolute inset-0 bg-[url('/track-order/track-order-hero.jpg')] bg-cover bg-center" />

                <div className="absolute inset-0 bg-black/65" />

                <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/65 to-black/20" />

                <div className="mx-auto flex min-h-57.5 max-w-7xl items-center px-4 sm:min-h-67.5 sm:px-6 lg:min-h-71.25 lg:px-8">
                    <div className="relative z-10 max-w-2xl">
                        <h1 className="text-[clamp(2.8rem,7vw,5rem)] font-black leading-[0.9] tracking-[-0.04em] text-white">
                            Track Your <span className="text-brand-primary">Order</span>
                        </h1>

                        <p className="mt-3 font-serif text-xl font-bold italic text-white sm:text-2xl md:text-3xl">
                            Delicious food is on its way!
                        </p>
                    </div>

                    <div className="absolute bottom-8 right-6 hidden rotate-[-5deg] text-center lg:block">
                        <Crown size={27} className="mx-auto fill-brand-primary text-brand-primary" />

                        <p className="mt-1 font-serif text-2xl font-bold italic leading-tight text-brand-primary">
                            Good Food
                            <br />
                            Good Mood
                            <br />
                            Roll King!
                        </p>

                        <span className="mx-auto mt-2 block h-0.75 w-28 rotate-[-5deg] rounded-full bg-brand-primary" />
                    </div>
                </div>
            </section>

            {/* =====================================================
          MAIN
      ====================================================== */}

            <section className="py-6 sm:py-8 lg:py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* =================================================
              SEARCH
          ================================================== */}

                    <section className="rounded-2xl border border-brand-border-light bg-white p-5 shadow-[0_5px_20px_rgba(0,0,0,0.05)] sm:p-7">
                        <div className="flex items-start gap-3">
                            <Search size={31} strokeWidth={2.2} className="mt-0.5 shrink-0 text-brand-text-dark" />

                            <div>
                                <h2 className="text-2xl font-black text-brand-text-dark sm:text-3xl">
                                    Track Your Order
                                </h2>

                                <p className="mt-1 text-sm text-brand-text-dark/60 sm:text-base">
                                    Enter your Order ID or Phone Number to get the latest status
                                    of your order.
                                </p>
                            </div>
                        </div>

                        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                            <div className="relative min-w-0 flex-1">
                                <Search size={21} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-text-dark" />

                                <input type="text" value={searchValue} onChange={(event) => { setSearchValue(event.target.value); setSearchError(""); }} onKeyDown={(event) => { if (event.key === "Enter") handleTrackOrder(); }} placeholder="Enter your order or phone number" className={`rk-input h-14 w-full bg-white pl-12 text-brand-text-dark ${searchError ? "border-brand-danger" : ""}`} />
                            </div>

                            <button type="button" onClick={handleTrackOrder} className="flex h-14 items-center justify-center gap-2 rounded-xl bg-brand-primary px-8 text-base font-black text-black transition-colors hover:bg-brand-primary-hover sm:min-w-45">
                                Track Order
                                <ArrowRight size={19} />
                            </button>
                        </div>

                        {searchError && (
                            <p className="mt-2 text-xs font-medium text-brand-danger">
                                {searchError}
                            </p>
                        )}
                    </section>

                    {/* =================================================
              CURRENT ORDER
          ================================================== */}

                    {searched && (
                        <section className="mt-5 overflow-hidden rounded-2xl border border-brand-border-light bg-white shadow-[0_5px_20px_rgba(0,0,0,0.05)]">
                            <div className="p-5 sm:p-7">
                                {/* Order header */}
                                <div className="flex flex-wrap items-start justify-between gap-4">
                                    <div>
                                        <h2 className="text-xl font-black text-brand-text-dark sm:text-2xl">
                                            Order #{activeOrder.orderId}
                                        </h2>

                                        <p className="mt-1 text-sm text-brand-text-dark/60">
                                            {activeOrder.orderTime}
                                        </p>
                                    </div>

                                    <StatusBadge status={activeOrder.status} />
                                </div>

                                {/* =================================================
                    TIMELINE
                ================================================== */}

                                <div className="mt-8">
                                    <DesktopTimeline getStepState={getStepState} activeOrder={activeOrder} />

                                    <MobileTimeline getStepState={getStepState} activeOrder={activeOrder} />
                                </div>

                                {/* Current status message */}
                                <StatusMessage status={activeOrder.status} message={currentStatus.message} />
                            </div>
                        </section>
                    )}

                    {/* =================================================
              ORDER HISTORY
          ================================================== */}

                    <section className="mt-5 rounded-2xl border border-brand-border-light bg-white p-5 shadow-[0_5px_20px_rgba(0,0,0,0.05)] sm:p-7">
                        <div className="flex items-start gap-3">
                            <Clock3 size={30} strokeWidth={2.2} className="mt-0.5 text-brand-text-dark" />

                            <div>
                                <h2 className="text-2xl font-black text-brand-text-dark sm:text-3xl">
                                    Your Order History
                                </h2>

                                <p className="mt-1 text-sm text-brand-text-dark/60 sm:text-base">
                                    View your recent orders
                                </p>
                            </div>
                        </div>

                        {/* Desktop history */}
                        <div className="mt-5 hidden overflow-hidden rounded-xl border border-brand-border-light md:block">
                            {orderHistory.map((order, index) => (
                                <HistoryRow key={order.id} order={order} last={index === orderHistory.length - 1} onView={() => navigate(`/order/${order.id}`)} />
                            ))}
                        </div>

                        {/* Mobile history */}
                        <div className="mt-5 space-y-3 md:hidden">
                            {orderHistory.map((order) => (
                                <MobileHistoryCard key={order.id} order={order} onView={() => navigate(`/order/${order.id}`)} />
                            ))}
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
   DESKTOP TIMELINE
============================================================ */

const DesktopTimeline = ({ getStepState, activeOrder }) => {
    return (
        <div className="hidden md:block">
            <div className="relative flex items-start">
                <TimelineDesktopStep
                    state={getStepState(1)}
                    icon={Check}
                    title="Order Placed"
                    time={activeOrder.placedTime}
                />

                <TimelineDesktopLine active={getStepState(2) !== "pending"} />

                <TimelineDesktopStep
                    state={getStepState(2)}
                    icon={Bike}
                    title="Out for Delivery"
                    time={activeOrder.deliveryTime}
                />

                <TimelineDesktopLine active={getStepState(3) === "completed"} />

                <TimelineDesktopStep
                    state={getStepState(3)}
                    icon={Home}
                    title="Delivered"
                    time={getStepState(3) === "completed" ? "Delivered" : ""}
                />
            </div>
        </div>
    );
};

/* ============================================================
   MOBILE TIMELINE
============================================================ */

const MobileTimeline = ({ getStepState, activeOrder }) => {
    return (
        <div className="md:hidden">
            <div className="relative">
                <div className="absolute bottom-7 left-6 top-7 w-0.5 bg-brand-border-light" />

                <div className="relative space-y-6">
                    <TimelineMobileStep
                        state={getStepState(1)}
                        icon={Check}
                        title="Order Placed"
                        time={activeOrder.placedTime}
                    />

                    <TimelineMobileStep
                        state={getStepState(2)}
                        icon={Bike}
                        title="Out for Delivery"
                        time={activeOrder.deliveryTime}
                    />

                    <TimelineMobileStep
                        state={getStepState(3)}
                        icon={Home}
                        title="Delivered"
                        time={getStepState(3) === "completed" ? "Delivered" : "Pending"}
                    />
                </div>
            </div>
        </div>
    );
};

/* ============================================================
   DESKTOP TIMELINE STEP
============================================================ */

const TimelineDesktopStep = ({
    state,
    icon: Icon,
    title,
    time,
}) => {
    const completed = state === "completed";
    const active = state === "active";

    return (
        <div className="relative z-10 flex min-w-32.5 flex-1 flex-col items-center text-center">
            <div className={`flex h-14 w-14 items-center justify-center rounded-full ${completed ? "bg-brand-success text-white" : active ? "bg-brand-primary text-black shadow-[0_0_0_6px_rgba(255,193,7,0.15)]" : "bg-brand-surface-soft text-brand-text-dark/40"}`}>
                <Icon size={27} strokeWidth={2.5} />
            </div>

            <h3 className={`mt-3 text-sm font-black sm:text-base ${completed || active ? "text-brand-text-dark" : "text-brand-text-dark/50"}`}>
                {title}
            </h3>

            <p className={`mt-0.5 text-xs ${completed || active ? "text-brand-text-dark" : "text-brand-text-dark/40"}`}>
                {time || "Pending"}
            </p>
        </div>
    );
};

/* ============================================================
   DESKTOP TIMELINE LINE
============================================================ */

const TimelineDesktopLine = ({ active }) => {
    return (
        <div className={`mt-7 h-0.75 flex-1 border-t-[3px] border-dashed ${active ? "border-brand-success" : "border-brand-border-light"}`} />
    );
};

/* ============================================================
   MOBILE TIMELINE STEP
============================================================ */

const TimelineMobileStep = ({
    state,
    icon: Icon,
    title,
    time,
}) => {
    const completed = state === "completed";
    const active = state === "active";

    return (
        <div className="relative z-10 flex items-center gap-4">
            <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${completed ? "bg-brand-success text-white" : active ? "bg-brand-primary text-black shadow-[0_0_0_5px_rgba(255,193,7,0.15)]" : "bg-brand-surface-soft text-brand-text-dark/40"}`}>
                <Icon size={23} strokeWidth={2.5} />
            </div>

            <div>
                <h3 className={`text-sm font-black sm:text-base ${completed || active ? "text-brand-text-dark" : "text-brand-text-dark/50"}`}>
                    {title}
                </h3>

                <p className="mt-0.5 text-xs text-brand-text-dark/55">
                    {time || "Pending"}
                </p>
            </div>
        </div>
    );
};

/* ============================================================
   STATUS BADGE
============================================================ */

const StatusBadge = ({ status }) => {
    const config = {
        placed: {
            text: "Order Placed",
            icon: CheckCircle2,
            className: "bg-brand-primary/15 text-brand-text-dark",
        },
        preparing: {
            text: "Preparing Your Order",
            icon: Clock3,
            className: "bg-brand-primary/15 text-brand-text-dark",
        },
        "out-for-delivery": {
            text: "Out for Delivery",
            icon: Bike,
            className: "bg-brand-success/10 text-brand-success",
        },
        delivered: {
            text: "Delivered",
            icon: CheckCircle2,
            className: "bg-brand-success/10 text-brand-success",
        },
    };

    const current = config[status] || config.placed;
    const Icon = current.icon;

    return (
        <span className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-black sm:text-sm ${current.className}`}>
            <Icon size={18} />
            {current.text}
        </span>
    );
};

/* ============================================================
   STATUS MESSAGE
============================================================ */

const StatusMessage = ({ status, message }) => {
    const isDelivered = status === "delivered";

    return (
        <div className={`mt-7 flex items-center gap-4 rounded-xl px-5 py-4 ${isDelivered ? "bg-brand-success/10" : "bg-brand-success/10"}`}>
            <div className="hidden shrink-0 sm:flex">
                <Bike size={49} strokeWidth={1.8} className="text-brand-success" />
            </div>

            <div>
                <h3 className="text-base font-black text-brand-text-dark sm:text-lg">
                    {isDelivered ? "Your order has been delivered!" : "Your order is out for delivery!"}
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-brand-text-dark/65 sm:text-sm">
                    {message}
                </p>
            </div>
        </div>
    );
};

/* ============================================================
   HISTORY ROW
============================================================ */

const HistoryRow = ({ order, last, onView }) => {
    return (
        <div className={`grid grid-cols-[90px_170px_1fr_80px_125px_140px_35px] items-center gap-3 px-3 py-3 sm:px-4 ${!last ? "border-b border-brand-border-light" : ""}`}>
            <img src={order.image} alt={order.items} className="h-14 w-16 rounded-lg object-cover" />

            <div>
                <p className="text-sm font-black text-brand-text-dark">
                    #{order.id}
                </p>

                <p className="mt-1 text-xs text-brand-text-dark/60">
                    {order.date}
                </p>
            </div>

            <div className="min-w-0">
                <p className="truncate text-sm font-medium text-brand-text-dark">
                    {order.items}
                </p>

                <p className="mt-1 text-xs text-brand-text-dark/55">
                    {order.itemCount}
                </p>
            </div>

            <p className="text-sm font-black text-brand-text-dark">
                ₹{order.amount}
            </p>

            <span className="w-fit rounded-lg bg-brand-success/10 px-3 py-2 text-xs font-black text-brand-success">
                {order.status}
            </span>

            <button type="button" onClick={onView} className="flex items-center justify-center rounded-lg border border-brand-border-light px-3 py-2 text-xs font-black text-brand-text-dark transition-colors hover:border-brand-primary hover:bg-brand-primary/5">
                View Details
            </button>

            <ChevronRight size={20} className="text-brand-text-dark/60" />
        </div>
    );
};

/* ============================================================
   MOBILE HISTORY CARD
============================================================ */

const MobileHistoryCard = ({ order, onView }) => {
    return (
        <div className="rounded-xl border border-brand-border-light p-3">
            <div className="flex gap-3">
                <img src={order.image} alt={order.items} className="h-16 w-16 shrink-0 rounded-lg object-cover" />

                <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                        <div>
                            <p className="text-sm font-black text-brand-text-dark">
                                #{order.id}
                            </p>

                            <p className="mt-1 text-xs text-brand-text-dark/55">
                                {order.date}
                            </p>
                        </div>

                        <span className="shrink-0 rounded-md bg-brand-success/10 px-2 py-1 text-[10px] font-black text-brand-success">
                            {order.status}
                        </span>
                    </div>

                    <p className="mt-2 truncate text-sm font-medium text-brand-text-dark">
                        {order.items}
                    </p>

                    <p className="mt-0.5 text-xs text-brand-text-dark/55">
                        {order.itemCount}
                    </p>
                </div>
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-brand-border-light pt-3">
                <p className="text-lg font-black text-brand-text-dark">
                    ₹{order.amount}
                </p>

                <button type="button" onClick={onView} className="flex items-center gap-1.5 rounded-lg border border-brand-border-light px-3 py-2 text-xs font-black text-brand-text-dark">
                    View Details
                    <ChevronRight size={15} />
                </button>
            </div>
        </div>
    );
};

/* ============================================================
   SERVICE BAR
============================================================ */

const ServiceBar = () => {
    return (
        <section className="rk-section-dark py-5 sm:py-6">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4">
                    <ServiceItem icon="🍃" title="Fresh Ingredients" description="Always Fresh, Always Tasty" />

                    <ServiceItem icon={<CheckCircle2 size={34} strokeWidth={1.8} />} title="Hygienic Food" description="Prepared with Care" bordered />

                    <ServiceItem icon={<Crown size={34} strokeWidth={1.8} />} title="Great Taste" description="Loved by Everyone" borderedTop />

                    <ServiceItem icon={<Bike size={35} strokeWidth={1.8} />} title="Fast Delivery" description="Within 10 KM" bordered borderedTop />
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

export default TrackOrder;