import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    Bike,
    Check,
    CheckCircle2,
    ChevronDown,
    Clock3,
    Crown,
    FileText,
    Home,
    LockKeyhole,
    MapPin,
    Pencil,
    Phone,
    Plus,
    ShieldCheck,
    ShoppingBag,
    Store,
    Tag,
    Truck,
    User,
    WalletCards,
} from "lucide-react";

const initialCartItems = [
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
];

const localities = [
    "Simri Bakhtiyarpur",
    "Sarbela",
    "Teliyahat",
    "Kusmi",
    "Paharpur",
    "Phensa",
    "Pahalam",
    "Bhagwanpur",
    "Bhatoni",
    "Bodha",
    "Ghordour",
    "Kasimpur",
    "Lachminya",
    "Madhuban",
    "Maharas",
    "Miya Chowk",
    "Mobarakpur",
    "Samastipur",
];

// CHECKOUT STEP
const CheckoutStep = ({ icon: Icon, label, active, completed }) => {
    return (
        <div className="flex min-w-0 flex-1 flex-col items-center text-center">
            <div className={`flex h-11 w-11 items-center justify-center rounded-full sm:h-12 sm:w-12 ${active ? "bg-brand-primary text-black" : completed ? "bg-brand-primary text-black" : "bg-white/20 text-white/50"}`}>
                <Icon size={22} strokeWidth={2.5} />
            </div>

            <span className={`mt-1.5 text-[10px] font-bold sm:text-xs ${active ? "text-brand-primary" : completed ? "text-white" : "text-white/50"}`}>{label}</span>
        </div>
    );
};

// PROGRESS LINE
const ProgressLine = ({ active = false }) => {
    return (
        <div className={`mb-6 h-0.5 flex-1 ${active ? "bg-brand-primary" : "bg-white/20"}`} />
    );
};


// FORM FIELD
const FormField = ({
    label,
    required,
    optional,
    icon: Icon,
    error,
    children,
}) => {
    return (
        <div>
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-brand-text-dark">
                {Icon && <Icon size={16} />}
                <span>{label}</span>

                {required && <span className="text-brand-danger">*</span>}
                {optional && (
                    <span className="text-xs font-normal text-brand-text-muted">(Optional)</span>
                )}
            </label>

            {children}
            {error && (
                <p className="mt-1.5 text-xs font-medium text-brand-danger">{error}</p>
            )}
        </div>
    );
};

// DELIVERY OPTION
const DeliveryOption = ({
    selected,
    icon: Icon,
    title,
    description,
    onClick,
}) => {
    return (
        <button
            type="button"
            onClick={onClick}
            className={`flex items-center gap-3 rounded-md border px-4 py-3 text-left transition-all ${selected ? "border-brand-primary bg-brand-primary/10" : "border-brand-border-light bg-white hover:border-brand-primary/40"}`}
        >
            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${selected ? "border-brand-primary" : "border-brand-border-light"}`}>
                {selected && <span className="h-3 w-3 rounded-full bg-brand-primary" />}
            </span>
            <Icon size={30} strokeWidth={2} className={selected ? "text-brand-text-dark" : "text-brand-text-dark/60"} />
            <span className="min-w-0">
                <span className="block text-sm font-bold text-brand-text-dark">{title}</span>
                <span className="mt-0.5 block text-xs text-brand-text-dark/70">{description}</span>
            </span>
        </button>
    );
};

// SUMMARY ROW
const SummaryRow = ({ label, value, positive = false }) => {
    return (
        <div className="flex items-center justify-between text-sm">
            <span className="text-brand-text-dark font-medium">{label}</span>
            <span className={`font-bold ${positive ? "text-brand-success" : "text-brand-text-dark"}`}>
                {value}
            </span>
        </div>
    );
};

// SERVICE BAR
const ServiceBar = () => {
    return (
        <section className="rk-section-dark py-5 sm:py-6">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4">
                    <ServiceItem icon="🍃" title="Fresh Ingredients" description="Always Fresh, Always Tasty" />
                    <ServiceItem icon={<ShieldCheck size={34} strokeWidth={1.8} />} title="Hygienic Food" description="Prepared with Care" bordered />
                    <ServiceItem icon={<Crown size={34} strokeWidth={1.8} />} title="Great Taste" description="Loved by Everyone" borderedTop />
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
                <h3 className="text-sm font-bold text-white sm:text-base">{title}</h3>
                <p className="text-[10px] text-brand-text-muted sm:text-xs">{description}</p>
            </div>
        </div>
    );
};

const Checkout = () => {
    const navigate = useNavigate();
    const [cartItems] = useState(initialCartItems);
    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        locality: "",
        address: "",
        deliveryType: "home",
        instructions: "",
    });

    const [couponCode, setCouponCode] = useState("");
    const [couponApplied, setCouponApplied] = useState(false);
    const [errors, setErrors] = useState({});
    const [placingOrder, setPlacingOrder] = useState(false);

    const deliveryCharge = formData.deliveryType === "pickup" ? 0 : 29.99;
    const discount = couponApplied ? 20 : 0;

    const itemsCount = useMemo(
        () => cartItems.reduce((total, item) => total + item.quantity, 0),
        [cartItems]
    );

    const itemsTotal = useMemo(
        () =>
            cartItems.reduce(
                (total, item) => total + item.price * item.quantity,
                0
            ),
        [cartItems]
    );

    const totalAmount = itemsTotal + deliveryCharge - discount;

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((current) => ({
            ...current,
            [name]: value,
        }));

        if (errors[name]) {
            setErrors((current) => ({
                ...current,
                [name]: "",
            }));
        }
    };

    const handleDeliveryType = (type) => {
        setFormData((current) => ({
            ...current,
            deliveryType: type,
        }));
    };

    const handleApplyCoupon = () => {
        if (!couponCode.trim()) return;

        setCouponApplied(true);
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.fullName.trim()) {
            newErrors.fullName = "Please enter your full name.";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "Please enter your phone number.";
        } else if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
            newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
        }

        if (!formData.locality) {
            newErrors.locality = "Please select your locality.";
        }

        if (formData.deliveryType === "home" && !formData.address.trim()) {
            newErrors.address = "Please enter your complete delivery address.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handlePlaceOrder = async (event) => {
        event.preventDefault();

        if (!validateForm()) {
            return;
        }

        setPlacingOrder(true);

        /*
          Replace this section with your actual order API.
    
          Example:
    
          await ordersApi.create({
            customer: formData,
            items: cartItems,
            paymentMethod: "COD",
            subtotal: itemsTotal,
            deliveryCharge,
            discount,
            total: totalAmount,
          });
        */

        setTimeout(() => {
            setPlacingOrder(false);

            navigate("/order-success", {
                state: {
                    order: {
                        customer: formData,
                        items: cartItems,
                        itemsTotal,
                        deliveryCharge,
                        discount,
                        totalAmount,
                    },
                },
            });
        }, 800);
    };

    return (
        <main className="bg-brand-surface-soft">
            <section className="relative overflow-hidden bg-brand-dark">
                <div className="absolute inset-0 bg-[url('/checkout/checkout-hero.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-black/65" />
                <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/65 to-black/20" />

                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
                    <div className="relative z-10 max-w-3xl">
                        <h1 className="text-[clamp(2.7rem,7vw,5.5rem)] font-black font-serif leading-[0.9] tracking-[-0.04em] text-white">
                            Complete Your <span className="text-brand-primary">Order</span>
                        </h1>

                        <p className="mt-3 text-base sm:text-xl font-bold italic text-white">
                            Almost there! Fill in the details to get your delicious food.
                        </p>

                        {/* Progress */}
                        <div className="mt-8 flex max-w-2xl items-center">
                            <CheckoutStep icon={ShoppingBag} label="Cart" completed />
                            <ProgressLine active />
                            <CheckoutStep icon={FileText} label="Order Details" active />
                            <ProgressLine />
                            <CheckoutStep icon={Check} label="Order Placed" />
                        </div>
                    </div>

                    <div className="absolute bottom-7 right-8 hidden max-w-45 -rotate-6 text-center lg:block">
                        <Crown size={28} className="mx-auto fill-brand-primary text-brand-primary" />
                        <p className="mt-2 font-serif text-2xl font-bold italic leading-tight text-brand-primary">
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

            {/* CHECKOUT CONTENT */}
            <section className="py-6 sm:py-8 lg:py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <form onSubmit={handlePlaceOrder}>
                        <div className="grid items-start gap-5 lg:grid-cols-[1fr_370px] xl:grid-cols-[1fr_390px]">

                            {/* LEFT SIDE */}
                            <div className="space-y-5">
                                <section className="rounded-xl border border-brand-border-light bg-brand-surface p-5 sm:p-7">
                                    <div className="flex flex-wrap items-start justify-between gap-4">
                                        <div className="flex items-start gap-3">
                                            <MapPin size={24} strokeWidth={2} className="mt-0.5 text-brand-text-dark" />
                                            <div>
                                                <h2 className="text-xl sm:text-2xl font-extrabold text-brand-text-dark ">Delivery Details</h2>
                                                <p className="mt-0.5 text-sm text-brand-text-dark/80 sm:text-base">
                                                    Fill in your details to complete the order
                                                </p>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => alert("Location access can be connected here.")}
                                            className="flex items-center gap-2 rounded-md bg-brand-primary px-4 py-2.5 text-sm font-bold text-black transition-colors hover:bg-brand-primary-hover"
                                        >
                                            <MapPin size={17} />
                                            Use My Location
                                        </button>
                                    </div>

                                    <div className="mt-6 space-y-5">
                                        <FormField
                                            label="Full Name"
                                            required
                                            icon={User}
                                            error={errors.fullName}
                                        >
                                            <input
                                                id="fullName"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleChange}
                                                type="text"
                                                placeholder="Enter your full name"
                                                className={`rk-input bg-white text-sm text-brand-text-dark ${errors.fullName ? "border-brand-danger" : ""}`}
                                            />
                                        </FormField>

                                        {/* Phone */}
                                        <FormField label="Phone Number" required icon={Phone} error={errors.phone}>
                                            <div className="flex overflow-hidden rounded-md border border-brand-border-light bg-white focus-within:border-brand-primary ">
                                                <div className="flex items-center gap-1 border-r border-brand-border-light px-3 text-sm font-semibold text-brand-text-dark">
                                                    +91 <ChevronDown size={14} />
                                                </div>

                                                <input
                                                    id="phone"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleChange}
                                                    type="tel"
                                                    inputMode="numeric"
                                                    maxLength={10}
                                                    placeholder="Enter your phone number"
                                                    className="min-w-0 flex-1 border-0 px-3 py-2.5 text-sm text-brand-text-dark outline-none placeholder:text-brand-text-dark/40"
                                                />
                                            </div>
                                        </FormField>

                                        {/* Locality */}
                                        <FormField label="Locality / Area" required icon={MapPin} error={errors.locality}>
                                            <div className="relative">
                                                <select
                                                    id="locality"
                                                    name="locality"
                                                    value={formData.locality}
                                                    onChange={handleChange}
                                                    className={`rk-input appearance-none bg-white pr-10 text-sm text-brand-text-dark cursor-pointer ${errors.locality ? "border-brand-danger" : ""}`}
                                                >
                                                    <option value="">Select locality</option>
                                                    {localities.map((locality) => (
                                                        <option key={locality} value={locality}>
                                                            {locality}
                                                        </option>
                                                    ))}
                                                </select>
                                                <ChevronDown size={18} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-brand-text-dark" />
                                            </div>
                                        </FormField>

                                        {/* Address */}
                                        {formData.deliveryType === "home" && (
                                            <FormField label="Full Delivery Address" required icon={Home} error={errors.address}>
                                                <textarea
                                                    id="address"
                                                    name="address"
                                                    value={formData.address}
                                                    onChange={handleChange}
                                                    rows={3}
                                                    placeholder="House No., Street, Landmark, etc."
                                                    className={`rk-input min-h-26.25 resize-none bg-white text-sm text-brand-text-dark ${errors.address ? "border-brand-danger" : ""}`}
                                                />
                                            </FormField>
                                        )}

                                        {/* Delivery Preference */}
                                        <div>
                                            <div className="mb-3 flex items-start gap-3">
                                                <Truck size={24} className="mt-0.5 text-brand-text-dark" />
                                                <div>
                                                    <h3 className="text-base sm:text-lg font-bold text-brand-text-dark">Delivery Preference</h3>
                                                    <p className="text-xs text-brand-text-dark/80 sm:text-sm">
                                                        Choose how you want to receive your order
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="grid gap-3 sm:grid-cols-2">
                                                <DeliveryOption
                                                    selected={formData.deliveryType === "home"}
                                                    icon={Bike}
                                                    title="Home Delivery"
                                                    description="Get it at your doorstep"
                                                    onClick={() => handleDeliveryType("home")}
                                                />

                                                <DeliveryOption
                                                    selected={formData.deliveryType === "pickup"}
                                                    icon={Store}
                                                    title="Self Pickup"
                                                    description="Pick up from our outlet"
                                                    onClick={() => handleDeliveryType("pickup")}
                                                />
                                            </div>
                                        </div>

                                        {/* Instructions */}
                                        {/* <FormField label="Additional Instructions" icon={FileText} optional>
                                            <textarea
                                                id="instructions"
                                                name="instructions"
                                                value={formData.instructions}
                                                onChange={handleChange}
                                                rows={3}
                                                maxLength={200}
                                                placeholder="e.g. Ring the bell, call on arrival, extra spicy, etc."
                                                className="rk-input min-h-25 resize-none bg-white text-brand-text-dark"
                                            />

                                            <div className="mt-1 text-right text-xs text-brand-text-dark/45">
                                                {formData.instructions.length}/200
                                            </div>
                                        </FormField> */}
                                    </div>
                                </section>

                                {/* Delivery Areas */}
                                <section className="rounded-xl bg-brand-primary/10 px-5 py-5 sm:px-7">
                                    <div className="flex items-start gap-4">
                                        <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary">
                                            <Bike size={26} className="text-black" />
                                        </div>

                                        <div>
                                            <div className='flex items-center gap-2'>
                                                <h3 className="text-xl font-extrabold text-brand-text-dark sm:text-2xl">We Deliver To</h3>
                                                <Bike size={25} className="sm:hidden text-brand-orange mb-2" />
                                            </div>
                                            <div className=" flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] sm:text-sm font-medium text-brand-text-dark">
                                                <span>Simri Bakhtiyarpur</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Kusmi</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Teliyahat</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Sarbela</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Paharpur</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Phensa</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Bhagwanpur</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Bhatoni</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Bodha</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Ghordour</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Kasimpur</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Lachminya</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Madhuban</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Maharas</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Miya Chowk</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Mobarakpur</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Pahalam</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                                <span>Samastipur</span>
                                                <span className="hidden sm:block text-xs">|</span>
                                            </div>

                                            <p className="mt-2 text-xs text-brand-text-dark/80 sm:text-sm">
                                                Currently, we deliver only within 10 KM of Simri
                                                Bakhtiyarpur.
                                            </p>
                                        </div>
                                    </div>
                                </section>
                            </div>

                            {/* RIGHT SIDE */}
                            <aside className="space-y-4 lg:sticky lg:top-24">

                                {/* Order Summary */}
                                <section className="rounded-xl border border-brand-border-light bg-brand-surface p-5 sm:p-6">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-1.5">
                                            <FileText size={22} className="text-brand-text-dark" />
                                            <h2 className="text-xl font-bold text-brand-text-dark">Order Summary</h2>
                                        </div>

                                        <Link
                                            to="/cart"
                                            className="flex items-center gap-1.5 rounded-md border border-brand-primary bg-brand-primary/10 px-3 py-2 text-xs font-semibold text-brand-text-dark transition-colors hover:bg-brand-primary sm:text-sm">
                                            <Pencil size={14} />
                                            Edit Cart
                                        </Link>
                                    </div>

                                    <div className="mt-5 divide-y divide-brand-border-light">
                                        {cartItems.map((item) => (
                                            <div key={item.id} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="h-17.5 w-17.5 shrink-0 rounded-lg object-cover"
                                                />

                                                <div className="min-w-0 flex-1">
                                                    <div className="flex items-start justify-between gap-2">
                                                        <div className="min-w-0">
                                                            <h3 className="truncate text-sm font-bold text-brand-text-dark">{item.name}</h3>
                                                            <p className="mt-0.5 text-xs text-brand-text-dark/80">{item.subtitle}</p>
                                                        </div>
                                                        <span className="shrink-0 text-xs text-brand-text-dark/90">Qty: {item.quantity}</span>
                                                    </div>

                                                    <p className="mt-2 text-base font-bold text-brand-danger">
                                                        ₹{item.price * item.quantity}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-4 space-y-3 border-t border-brand-border-light pt-4">
                                        <SummaryRow label="Items Total" value={`₹${itemsTotal.toFixed(2)}`} />
                                        <SummaryRow label="Delivery Charge" value={deliveryCharge === 0 ? "FREE" : `₹${deliveryCharge.toFixed(2)}`} />
                                        <SummaryRow label="Discount" value={`- ₹${discount.toFixed(2)}`} positive />

                                        <div className="flex items-center justify-between border-t border-brand-border-light pt-4">
                                            <span className="text-lg font-bold text-brand-text-dark">Total Amount</span>
                                            <span className="text-xl  sm:text-2xl font-extrabold text-brand-danger">₹{totalAmount.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </section>

                                {/* Coupon */}
                                {/* <section className="rounded-xl border border-brand-border-light bg-brand-surface p-5">
                                    <div className="flex items-center gap-2">
                                        <Tag size={20} className="text-brand-primary-dark" />
                                        <h3 className="text-sm font-bold text-brand-text-dark sm:text-base">Have a Coupon Code?</h3>
                                    </div>

                                    <div className="mt-3 flex gap-2">
                                        <input
                                            type="text"
                                            value={couponCode}
                                            onChange={(event) => setCouponCode(event.target.value)}
                                            disabled={couponApplied}
                                            placeholder="Enter coupon code"
                                            className="rk-input min-w-0 flex-1 bg-white text-sm text-brand-text-dark"
                                        />
                                        <button
                                            type="button"
                                            onClick={handleApplyCoupon}
                                            disabled={couponApplied || !couponCode.trim()}
                                            className="rounded-md bg-brand-primary px-4 text-sm font-semibold text-black transition-colors hover:bg-brand-primary-hover disabled:cursor-not-allowed disabled:opacity-50">
                                            {couponApplied ? "Applied" : "Apply"}
                                        </button>
                                    </div>

                                    {couponApplied && (
                                        <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-brand-success cursor-pointer">
                                            <CheckCircle2 size={14} />
                                            ₹20 discount applied.
                                        </p>
                                    )}
                                </section> */}

                                {/* COD */}
                                <section className="rounded-xl border border-brand-success/20 bg-brand-success/10 p-5">
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
                                            <ShieldCheck size={24} className="text-brand-success" />
                                        </div>

                                        <div>
                                            <h3 className="text-base font-bold text-brand-text-dark sm:text-lg">Cash on Delivery (COD)</h3>
                                            <p className="mt-1 text-xs leading-relaxed text-brand-text-dark/80 sm:text-sm">
                                                Pay when you receive your order. No online payment required.
                                            </p>
                                        </div>
                                    </div>
                                </section>

                                {/* Place Order */}
                                <button
                                    type="submit"
                                    disabled={placingOrder}
                                    className="flex w-full items-center justify-center gap-2 rounded-md bg-brand-primary px-5 py-3 text-[15px] font-bold text-black transition-all hover:bg-brand-primary-hover disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                                >
                                    {placingOrder ? (
                                        <>
                                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                                            Placing Order...
                                        </>
                                    ) : (
                                        <>
                                            <Crown size={18} />
                                            Place Order
                                            <ArrowRight size={18} />
                                        </>
                                    )}
                                </button>

                                <p className="flex items-center justify-center gap-2 text-xs text-brand-text-dark/60">
                                    <LockKeyhole size={14} />
                                    Your information is safe with us.
                                </p>
                            </aside>
                        </div>
                    </form>
                </div>
            </section>

            {/* SERVICE BAR */}
            <ServiceBar />
        </main>
    );
};


export default Checkout;