import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Bike, CheckCircle2, Home, Crown, MapPin, Phone, ShieldCheck, User, FileText, Store, Loader2, } from "lucide-react";
import { useCart } from "../context/CartContext";
import { api } from "../lib/api";

const localities = [
    "Bhagwanpur",
    "Bhatoni",
    "Bodha",
    "Ghordour",
    "Kasimpur",
    "Kusmi",
    "Lachminya",
    "Madhuban",
    "Maharas",
    "Miya Chowk",
    "Mobarakpur",
    "Pahalam",
    "Paharpur",
    "Phensa",
    "Samastipur",
    "Sarbela",
    "Simri",
    "Simri Bakhtiyarpur",
    "Teliyahat",
];


const Field = ({ label, required, icon: Icon, error, children }) => (
    <div>
        <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-brand-dark">
            <Icon size={16} />
            {label}
            {required && <span className="text-brand-danger">*</span>}
        </label>
        {children}
        {error && (
            <p className="mt-1 text-xs font-medium text-brand-danger">{error}</p>
        )}
    </div>
);

const DeliveryOption = ({ selected, icon: Icon, title, description, onClick }) => (
    <button
        type="button"
        onClick={onClick}
        className={`flex items-center gap-3 rounded-md border px-4 py-3 text-left cursor-pointer 
            ${selected
                ? "border-brand-primary bg-brand-primary/10 text-brand-dark"
                : "border-brand-border-light text-brand-dark-light opacity-90"
            }`
        }
    >
        <span className={`flex h-6 w-6 items-center justify-center rounded-full border-2 ${selected ? "border-brand-primary" : "border-brand-border-light"}`}>
            {selected && <span className="h-3 w-3 rounded-full bg-brand-primary" />}
        </span>
        <Icon size={28} />
        <span>
            <b className="block text-sm">{title}</b>
            <small className="text-xs text-brand-text-dark/80">{description}</small>
        </span>
    </button>
);

const Summary = ({ label, value, green, big }) => (
    <div className="flex items-center justify-between">
        <span className={big ? "font-extrabold text-base text-black" : "text-brand-dark font-medium"}>{label}</span>
        <span className={`${green ? "text-brand-success text-sm tracking-wider" : ""} ${big ? "text-2xl font-extrabold text-brand-danger" : "font-bold text-black text-base"}`} >
            {value}
        </span>
    </div>
);

const Checkout = () => {
    const navigate = useNavigate();
    const { items, subtotal, itemsCount, clearCart } = useCart();

    const [form, setForm] = useState({
        fullName: "",
        phone: "",
        locality: "",
        address: "",
        deliveryType: "home",
        instructions: "",
    });

    const [location, setLocation] = useState({
        latitude: null,
        longitude: null,
        accuracy: null,
    });

    const [errors, setErrors] = useState({});
    const [placing, setPlacing] = useState(false);
    const [pinningLocation, setPinningLocation] = useState(false);
    const [serverError, setServerError] = useState("");

    const deliveryCharge = form.deliveryType === "pickup" || subtotal >= 299 ? 0 : 29.99;
    const total = useMemo(() => subtotal + deliveryCharge, [subtotal, deliveryCharge]);

    const change = (e) => {
        const { name, value } = e.target;
        setForm((x) => ({ ...x, [name]: value }));
        setErrors((x) => ({ ...x, [name]: "" }));
        setServerError("");
    };

    const pinLocation = () => {
        if (pinningLocation || placing) return;

        setServerError("");
        setErrors((current) => ({
            ...current,
            location: ""
        }));

        if (!navigator.geolocation) {
            setErrors((current) => ({
                ...current,
                location: "Location services are not supported by your browser.",
            }));
            return;
        }

        setPinningLocation(true);
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const latitude = Number(position.coords.latitude);
                const longitude = Number(position.coords.longitude);
                const accuracy = Number(position.coords.accuracy);

                if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90 || !Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
                    setErrors((current) => ({
                        ...current,
                        location: "We could not get a valid location. Please try again.",
                    }));
                    setPinningLocation(false);
                    return;
                }

                setLocation({
                    latitude,
                    longitude,
                    accuracy: Number.isFinite(accuracy) && accuracy >= 0 ? accuracy : null,
                });

                setErrors((current) => ({ ...current, location: "" }));
                setServerError("");
                setPinningLocation(false);
            },
            (error) => {
                let message = "Unable to get your location. Please try again.";

                if (error.code === error.PERMISSION_DENIED) {
                    message = "Location permission was denied. Please allow location access and try again.";

                } else if (error.code === error.POSITION_UNAVAILABLE) {
                    message = "Your location is currently unavailable. Please try again.";

                } else if (error.code === error.TIMEOUT) {
                    message = "Location request timed out. Please try again.";
                }

                setErrors((current) => ({
                    ...current,
                    location: message,
                }));

                setPinningLocation(false);
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                maximumAge: 0,
            }
        );
    };

    const hasValidLocation = (value) => {
        const latitude = value?.latitude;
        const longitude = value?.longitude;

        const hasLatitude = latitude !== null && latitude !== undefined && String(latitude).trim() !== "";
        const hasLongitude = longitude !== null && longitude !== undefined && String(longitude).trim() !== "";

        if (!hasLatitude || !hasLongitude) return false;

        const parsedLatitude = Number(latitude);
        const parsedLongitude = Number(longitude);

        return Number.isFinite(parsedLatitude) && parsedLatitude >= -90 && parsedLatitude <= 90 && Number.isFinite(parsedLongitude) && parsedLongitude >= -180 && parsedLongitude <= 180;
    };


    const validate = () => {
        const e = {};

        if (!form.fullName.trim()) {
            e.fullName = "Full name is required.";
        }

        if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
            e.phone = "Enter a valid 10-digit Indian mobile number.";
        }

        if (!form.locality) {
            e.locality = "Select your locality.";
        }

        if (form.deliveryType === "home" && !form.address.trim()) {
            e.address = "Delivery address is required.";
        }

        if (!hasValidLocation(location)) {
            e.location = "Please pin your delivery location.";
        }

        setErrors(e);

        return !Object.keys(e).length;
    };

    const submit = async (e) => {
        e.preventDefault();

        if (!items.length) return navigate("/cart");
        if (!validate()) return;

        const hasLatitude = location?.latitude !== null && location?.latitude !== undefined && String(location.latitude).trim() !== "";
        const hasLongitude = location?.longitude !== null && location?.longitude !== undefined && String(location.longitude).trim() !== "";

        if (!hasLatitude || !hasLongitude || !Number.isFinite(Number(location.latitude)) || !Number.isFinite(Number(location.longitude))) {
            setErrors((current) => ({
                ...current,
                location: "Please pin your delivery location before placing the order.",
            }));
            return;
        }

        setPlacing(true);
        setServerError("");

        try {
            const { order } = await api.orders.create({
                customer: {
                    ...form,
                    location: {
                        latitude: location.latitude,
                        longitude: location.longitude,
                        accuracy: location.accuracy,
                    },
                },

                items: items.map((item) => ({
                    id: item.id,
                    quantity: item.quantity,
                })),
                paymentMethod: "COD",
            });

            clearCart();
            navigate("/order-success", { state: { order } });

        } catch (err) {
            setServerError(err.message);

        } finally {
            setPlacing(false);
        }
    };

    return (
        <main className="bg-brand-surface-soft">
            <section className="relative min-h-100 overflow-hidden bg-brand-dark sm:min-h-115">
                <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/lyyvf2pr/image/upload/v1790364578/rollking-checkout.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-black/25" />
                <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/60 to-black/10" />

                <div className="rk-container relative flex min-h-100 items-center sm:min-h-115">
                    <div>
                        <h1 className="text-[clamp(2.8rem,8vw,5.5rem)] font-black font-serif leading-[.9] text-white">
                            Complete Your <span className="text-brand-primary">Order</span>
                        </h1>
                        <p className="mt-4 text-lg text-white sm:text-2xl">
                            Almost there! Fill in the details to get your delicious food.
                        </p>
                    </div>
                </div>
            </section>

            <form onSubmit={submit} className="rk-container py-6 sm:py-10">
                <div className="grid gap-5 lg:grid-cols-[1fr_360px]">

                    {/* Left: Delivery details */}
                    <section className="rounded-xl border border-brand-border-light bg-white p-5 sm:p-7">
                        <div className="flex items-start gap-3">
                            <MapPin size={24} className='text-brand-dark mt-1' />
                            <div>
                                <h2 className="text-2xl font-extrabold text-brand-text-dark">Delivery Details</h2>
                                <p className="text-sm text-brand-text-dark/80">
                                    Fill in your details to complete the order.
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 space-y-5">
                            <Field
                                label="Full Name"
                                required
                                icon={User}
                                error={errors.fullName}
                            >
                                <input
                                    name="fullName"
                                    value={form.fullName}
                                    onChange={change}
                                    className="rk-input"
                                    placeholder="Enter your full name"
                                />
                            </Field>

                            <Field
                                label="Phone Number"
                                required
                                icon={Phone}
                                error={errors.phone}
                            >
                                <input
                                    name="phone"
                                    value={form.phone}
                                    onChange={change}
                                    inputMode="numeric"
                                    maxLength={10}
                                    className="rk-input"
                                    placeholder="Enter your phone number"
                                />
                            </Field>

                            <Field
                                label="Locality / Area"
                                required
                                icon={MapPin}
                                error={errors.locality}
                            >
                                <select
                                    name="locality"
                                    value={form.locality}
                                    onChange={change}
                                    className="rk-input bg-white cursor-pointer"
                                >
                                    <option value="">Select locality</option>
                                    {localities.map((x) => (
                                        <option key={x}>{x}</option>
                                    ))}
                                </select>
                            </Field>

                            <Field
                                label="Full Delivery Address"
                                required={form.deliveryType === "home"}
                                icon={Home}
                                error={errors.address}
                            >
                                <textarea
                                    name="address"
                                    value={form.address}
                                    onChange={change}
                                    className="rk-input min-h-28 resize-y"
                                    placeholder="House No., Street, Landmark, etc."
                                />
                            </Field>

                            <div className={`rounded-xl border p-4 transition-all duration-300 ${errors.location ? "border-brand-danger/40 bg-brand-danger/5" : location.latitude !== null && location.longitude !== null ? "border-brand-success/30 bg-brand-success/5" : "border-brand-primary/20 bg-brand-primary/5"}`}>
                                <div className="flex items-start gap-3">
                                    <div className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${pinningLocation ? "bg-brand-primary text-black" : location.latitude !== null && location.longitude !== null ? "bg-brand-success text-white" : "bg-brand-primary text-black"}`}>
                                        {pinningLocation ? (
                                            <>
                                                <span className="absolute inset-0 animate-ping rounded-full bg-brand-primary/40" />
                                                <Loader2 size={20} className="relative animate-spin" />
                                            </>
                                        ) : location.latitude !== null && location.longitude !== null ? (
                                            <CheckCircle2 size={20} />
                                        ) : (
                                            <MapPin size={20} />
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-sm font-bold text-brand-text-dark">
                                            Pin Your Delivery Location <span className="text-brand-danger">*</span>
                                        </h3>

                                        <p className="mt-1 text-xs text-brand-text-dark/70">
                                            Pin your current location so our delivery partner can find you easily.
                                        </p>

                                        {pinningLocation ? (
                                            <div className="mt-3 flex items-center gap-2 text-xs font-bold text-brand-primary-dark">
                                                <span className="relative flex h-4 w-4 items-center justify-center">
                                                    <span className="absolute inset-0 animate-ping rounded-full bg-brand-primary/50" />
                                                    <MapPin size={14} className="relative animate-bounce" />
                                                </span>
                                                Detecting your location...
                                            </div>
                                        ) : location.latitude !== null && location.longitude !== null ? (
                                            <div className="mt-3">
                                                <div className="flex items-center gap-2 text-sm font-semibold text-brand-success">
                                                    <CheckCircle2 size={17} />
                                                    Location pinned successfully
                                                </div>

                                                <p className="mt-1 text-[11px] text-brand-text-dark/60">
                                                    {location.latitude.toFixed(6)}, {location.longitude.toFixed(6)}
                                                    {location.accuracy !== null && (
                                                        <>
                                                            <span className="mx-1">·</span>
                                                            ±{Math.round(location.accuracy)}m accuracy
                                                        </>
                                                    )}
                                                </p>

                                                <button
                                                    type="button"
                                                    onClick={pinLocation}
                                                    disabled={pinningLocation || placing}
                                                    className="mt-3 cursor-pointer text-xs font-bold text-brand-danger underline disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    Update Location
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={pinLocation}
                                                disabled={pinningLocation || placing}
                                                className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-md bg-brand-primary px-4 py-2 text-xs font-bold text-black transition-all duration-200 hover:bg-brand-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                <MapPin size={15} />
                                                Pin My Location
                                            </button>
                                        )}

                                        {errors.location && (
                                            <p className="mt-2 text-xs font-medium text-brand-danger">
                                                {errors.location}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="mb-3 flex items-center gap-2 text-base font-bold text-brand-text-dark">
                                    <Bike size={20} /> Delivery Preference
                                </h3>
                                <div className="grid gap-3 sm:grid-cols-2">
                                    <DeliveryOption
                                        selected={form.deliveryType === "home"}
                                        icon={Bike}
                                        title="Home Delivery"
                                        description="Get it at your doorstep"
                                        onClick={() =>
                                            setForm((x) => ({ ...x, deliveryType: "home" }))
                                        }
                                    />
                                    <DeliveryOption
                                        selected={form.deliveryType === "pickup"}
                                        icon={Store}
                                        title="Self Pickup"
                                        description="Pick up from our outlet"
                                        onClick={() =>
                                            setForm((x) => ({ ...x, deliveryType: "pickup" }))
                                        }
                                    />
                                </div>
                            </div>

                            <Field label="Additional Instructions (Optional)" icon={FileText}>
                                <textarea
                                    name="instructions"
                                    value={form.instructions}
                                    onChange={change}
                                    maxLength={200}
                                    className="rk-input min-h-24 resize-y"
                                    placeholder="e.g. Ring the bell, call on arrival, extra spicy, etc."
                                />
                            </Field>
                        </div>

                        {serverError && (
                            <div className="mt-5 rounded-lg bg-brand-danger/10 p-3 text-sm font-medium text-brand-danger">
                                {serverError}
                            </div>
                        )}
                    </section>

                    {/* Right: Order summary */}
                    <aside className="h-fit rounded-xl border border-brand-border-light bg-white p-5 sm:p-6 lg:sticky lg:top-24">
                        <div className='flex items-center gap-2 border-b border-brand-border-light pb-4'>
                            <FileText size={24} className='text-brand-dark mt-1' />
                            <h2 className="text-2xl font-bold text-brand-text-dark">
                                Order Summary
                            </h2>
                        </div>

                        <div className="divide-y divide-gray-200">
                            {items.map((item) => (
                                <div key={item.id} className="flex gap-3 py-3">
                                    <img
                                        src={item.image || "/placeholder-food.jpg"}
                                        alt={item.name}
                                        className="h-14 w-14 rounded-lg object-cover"
                                    />
                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm font-bold text-black">{item.name} </p>
                                        <p className="text-xs text-brand-text-dark">Qty: {item.quantity}</p>
                                    </div>
                                    <b className="text-base text-brand-danger font-bold">₹{item.price * item.quantity}</b>
                                </div>
                            ))}
                        </div>

                        <div className="mt-4 space-y-3 border-t border-brand-border-light pt-4 text-sm">
                            <Summary
                                label={`Items Total (${itemsCount} items)`}
                                value={`₹${subtotal.toFixed(2)}`}
                            />
                            <Summary
                                label="Delivery Charge"
                                value={deliveryCharge ? `₹${deliveryCharge.toFixed(2)}` : "FREE"}
                                green={!deliveryCharge}
                            />
                            <div className="border-t border-brand-border-light pt-4">
                                <Summary
                                    label="Total Amount"
                                    value={`₹${total.toFixed(2)}`}
                                    big
                                />
                            </div>
                        </div>


                        <div className="mt-4 rounded-lg bg-brand-success/10 p-3 text-sm">
                            <div className="flex items-center gap-2 font-bold text-brand-success">
                                <CheckCircle2 size={18} />Cash on Delivery (COD)
                            </div>
                            <p className="mt-1 text-xs text-brand-text-dark/85">
                                Pay when you receive your order. No online payment required.
                            </p>
                        </div>

                        <button
                            type="submit"
                            disabled={placing}
                            className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-brand-primary hover:bg-brand-primary-hover px-5 py-3 text-base font-bold text-black disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                        >
                            {placing ? (
                                "Placing Order..."
                            ) : (
                                <>
                                    Place Order <ArrowRight size={19} />
                                </>
                            )}
                        </button>

                        <p className="mt-3 flex items-center justify-center gap-2 text-xs text-brand-text-dark/70">
                            <ShieldCheck size={15} />
                            Your information is safe with us.
                        </p>
                    </aside>
                </div>
            </form>

            {/* Delivery Areas */}
            <section className="bg-brand-dark-soft px-5 py-5 sm:px-7">
                <div className="flex items-start gap-4 max-w-7xl mx-auto">
                    <div>
                        <div className='flex items-center gap-2'>
                            <h3 className="text-xl font-extrabold text-brand-text sm:text-2xl">We Deliver To</h3>
                            <Bike size={26} className="text-brand-orange mb-2" />
                        </div>
                        <div className=" flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] sm:text-sm font-medium text-brand-text-muted">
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

                        <p className="mt-2 text-xs text-shadow-brand-text-muted sm:text-sm">
                            Currently, we deliver only within 10 KM of Simri
                            Bakhtiyarpur.
                        </p>
                    </div>
                </div>
            </section>

        </main>
    );
};

export default Checkout;