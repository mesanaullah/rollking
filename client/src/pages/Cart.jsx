import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    Bike,
    CheckCircle2,
    ChevronRight,
    Clock3,
    Crown,
    FileText,
    LockKeyhole,
    MapPin,
    Minus,
    Plus,
    ShoppingCart,
    Tag,
    Trash2,
    Truck,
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

const recommendedProducts = [
    {
        id: "paneer-roll",
        name: "Paneer Roll",
        subtitle: "1 Pc",
        price: 70,
        image: "/menu/rolls/paneer-roll.jpg",
    },
    {
        id: "veg-momos",
        name: "Veg Momos (Steamed)",
        subtitle: "10 Pcs",
        price: 50,
        image: "/menu/momos/veg-momos.jpg",
    },
    {
        id: "chicken-wings",
        name: "Chicken Wings",
        subtitle: "6 Pcs",
        price: 120,
        image: "/menu/chicken/chicken-wings.jpg",
    },
    {
        id: "french-fries",
        name: "French Fries",
        subtitle: "1 Pc",
        price: 70,
        image: "/menu/snacks/french-fries.jpg",
    },
];

const CartProductCard = ({ product, onAdd }) => {
    return (
        <article className="group overflow-hidden rounded-xl border border-brand-border-light bg-brand-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40">
            <div className="aspect-[1.55/1] overflow-hidden bg-brand-dark">
                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>

            <div className="p-2.5">
                <h3 className="truncate text-sm font-bold text-brand-text-dark sm:text-base">{product.name}</h3>
                <p className="mt-0.5 text-xs text-brand-text-dark/70">{product.subtitle}</p>
                <p className="mt-1.5 text-lg font-black leading-none text-brand-danger">₹{product.price}</p>

                <button
                    type="button"
                    onClick={() => onAdd(product)}
                    className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-md bg-brand-primary px-2 py-2 text-xs sm:text-sm font-bold text-black transition-colors hover:bg-brand-primary-hover cursor-pointer">
                    <ShoppingCart size={16} strokeWidth={2.3} />
                    Add to Cart
                </button>
            </div>
        </article>
    );
};

const QuantityControl = ({ item, onDecrease, onIncrease }) => {
    return (
        <div className="flex h-9 w-24 sm:w-auto items-center overflow-hidden rounded-md border border-brand-border-light bg-white">
            <button
                type="button"
                onClick={onDecrease}
                className="flex h-full w-1/3 items-center justify-center text-brand-text-dark transition-colors hover:bg-brand-surface-soft cursor-pointer"
            >
                <Minus size={15} strokeWidth={2.5} />
            </button>

            <span className="flex h-full w-1/3 items-center justify-center border-x border-brand-border-light px-2 text-sm font-bold text-brand-text-dark">{item.quantity}</span>

            <button
                type="button"
                onClick={onIncrease}
                className="flex h-full w-1/3 items-center justify-center text-brand-text-dark transition-colors hover:bg-brand-surface-soft cursor-pointer"
            >
                <Plus size={15} strokeWidth={2.5} />
            </button>
        </div>
    );
};

const EmptyCart = () => {
    return (
        <div className="flex min-h-125 flex-col items-center justify-center rounded-xl border border-brand-border-light bg-brand-surface px-5 py-12 text-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-brand-primary/10">
                <ShoppingCart size={45} strokeWidth={1.7} className="text-brand-primary-dark" />
            </div>
            <h1 className="mt-6 text-3xl font-black font-serif text-brand-text-dark sm:text-4xl">Your Cart is Empty</h1>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-brand-text-dark/65 sm:text-base">
                Looks like you haven't added anything to your cart yet. Explore our
                delicious rolls, biryani, momos and more.
            </p>

            <Link to="/menu" className="rk-btn-primary mt-6 py-2 px-4 rounded-md gap-1.5 font-semibold cursor-pointer">
                <ShoppingCart size={16} />
                Explore Menu
                <ArrowRight size={16} />
            </Link>
        </div>
    );
};

const Cart = () => {
    const navigate = useNavigate();

    const [cartItems, setCartItems] = useState(initialCartItems);
    const [couponCode, setCouponCode] = useState("");
    const [couponApplied, setCouponApplied] = useState(false);

    const deliveryCharge = 29.99;

    const itemsCount = useMemo(
        () => cartItems.reduce((total, item) => total + item.quantity, 0),
        [cartItems]
    );

    const itemsTotal = useMemo(
        () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
        [cartItems]
    );

    const discount = couponApplied ? 20 : 0;
    const totalAmount = itemsTotal + deliveryCharge - discount;

    const updateQuantity = (id, change) => {
        setCartItems((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + change) } : item)
            .filter((item) => item.quantity > 0)
        );
    };

    const removeItem = (id) => {
        setCartItems((current) => current.filter((item) => item.id !== id));
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const addRecommendedProduct = (product) => {
        setCartItems((current) => {
            const existing = current.find((item) => item.id === product.id);

            if (existing) {
                return current.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [
                ...current,
                {
                    ...product,
                    quantity: 1,
                },
            ];
        });
    };

    const handleApplyCoupon = () => {
        if (!couponCode.trim()) return;

        setCouponApplied(true);
    };

    return (
        <main className="bg-brand-surface-soft">
            <section className="relative min-h-75 overflow-hidden bg-brand-dark sm:min-h-87.5 lg:min-h-92.5">
                <div className="absolute inset-0 bg-[url('/cart/cart-hero.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-black/60" />
                <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/60 to-black/20" />

                <div className="mx-auto flex min-h-75 max-w-7xl items-center px-4 sm:min-h-87.5 sm:px-6 lg:min-h-92.5 lg:px-8">
                    <div className="relative z-10 max-w-2xl">
                        <h1 className="text-[clamp(3.2rem,9vw,6rem)] font-black font-serif leading-[0.85] text-white">
                            Your <span className="text-brand-primary">Cart</span>
                        </h1>

                        <div className="mt-4 flex items-center gap-3">
                            <p className="text-base sm:text-xl sm:ml-4 font-bold italic text-white">
                                Delicious food is just a few steps away!
                            </p>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4 sm:flex sm:flex-wrap">
                            <div className="flex items-center gap-2">
                                <span className="text-brand-primary">🍃</span>
                                <span className="text-xs font-medium text-white sm:text-sm">Fresh Ingredients</span>
                            </div>

                            <div className="flex items-center gap-2">
                                <CheckCircle2 size={18} className="text-white" />
                                <span className="text-xs font-medium text-white sm:text-sm">Hygienic Food</span>
                            </div>

                            <div className="flex items-center gap-2">
                                <Crown size={18} className="text-white" />
                                <span className="text-xs font-medium text-white sm:text-sm">Great Taste</span>
                            </div>

                            <div className="flex items-center gap-2">
                                <Bike size={20} className="text-brand-primary" />
                                <span className="text-xs font-medium text-white sm:text-sm">Fast Delivery</span>
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-8 right-5 hidden max-w-45 -rotate-6 text-center lg:block">
                        <Crown size={28} className="mx-auto fill-brand-primary text-brand-primary" />
                        <p className="mt-2 font-serif text-2xl font-bold italic leading-tight text-brand-primary">
                            Good Food
                            <br />
                            Good Mood
                            <br />
                            Roll King!
                        </p>

                        <span className="mx-auto mt-2 block h-0.75 w-28 rotate-[-deg] rounded-full bg-brand-primary" />
                    </div>
                </div>
            </section>

            {/* CART CONTENT */}
            <section className="py-6 sm:py-10 lg:py-12">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {cartItems.length === 0 ? (
                        <EmptyCart />
                    ) : (
                        <div className="grid items-start gap-6 lg:grid-cols-[1fr_330px] xl:grid-cols-[1fr_350px]">
                            <div>
                                <div className="overflow-hidden rounded-xl border border-brand-border-light bg-brand-surface">

                                    {/* Cart Header */}
                                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-brand-border-light px-4 py-4 sm:px-6">
                                        <div className="flex items-center gap-3">
                                            <ShoppingCart size={20} strokeWidth={2.3} className="text-black" />

                                            <h2 className="text-base sm:text-lg font-bold text-brand-text-dark">
                                                Your Cart
                                                <span className="ml-2 text-brand-text-dark/70">
                                                    ({itemsCount} {itemsCount === 1 ? "item" : "items"})
                                                </span>
                                            </h2>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={clearCart}
                                            className="flex items-center gap-1.5 text-sm font-semibold text-brand-danger transition-opacity hover:opacity-70 cursor-pointer"
                                        >
                                            <Trash2 size={17} />Clear Cart
                                        </button>
                                    </div>

                                    {/* Desktop column labels */}
                                    <div className="hidden grid-cols-[1fr_80px_160px_80px_35px] items-center gap-4 bg-white border-b border-brand-border-light px-4 py-3 text-xs font-bold text-brand-text-dark uppercase sm:grid sm:px-6">
                                        <span>Item</span>
                                        <span>Price</span>
                                        <span>Quantity</span>
                                        <span className='ml-4'>Total</span>
                                        <span />
                                    </div>

                                    {/* Cart Items */}
                                    <div>
                                        {cartItems.map((item) => (
                                            <div key={item.id} className="border-b border-brand-border-light/60 px-4 py-4 last:border-b-0 sm:px-6">

                                                {/* Desktop */}
                                                <div className="hidden grid-cols-[1fr_80px_160px_80px_35px] items-center gap-4 sm:grid">
                                                    <div className="flex min-w-0 items-center gap-3">
                                                        <img
                                                            src={item.image}
                                                            alt={item.name}
                                                            className="h-20 w-20 shrink-0 rounded-lg object-cover"
                                                        />

                                                        <div className="min-w-0">
                                                            <h3 className="text-sm font-bold text-brand-text-dark sm:text-base">{item.name}</h3>
                                                            <p className="mt-1 text-xs text-brand-text-dark/90">{item.subtitle}</p>
                                                        </div>
                                                    </div>
                                                    <p className="text-sm font-bold text-brand-text-dark">₹{item.price}</p>

                                                    <QuantityControl
                                                        item={item}
                                                        onDecrease={() => updateQuantity(item.id, -1)}
                                                        onIncrease={() => updateQuantity(item.id, 1)}
                                                    />

                                                    <p className="text-sm font-extrabold text-brand-text-dark ml-4">₹{item.price * item.quantity}</p>

                                                    <button
                                                        type="button"
                                                        onClick={() => removeItem(item.id)}
                                                        className="flex items-center justify-center text-brand-danger transition-opacity hover:opacity-60 cursor-pointer"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>

                                                {/* Mobile */}
                                                <div className="flex gap-3 sm:hidden">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="h-20 w-20 shrink-0 rounded-lg object-cover"
                                                    />

                                                    <div className="min-w-0 flex-1">
                                                        <div className="flex items-start justify-between gap-2">
                                                            <div>
                                                                <h3 className="text-sm font-bold text-brand-text-dark">{item.name}</h3>
                                                                <p className="mt-0.5 text-xs text-brand-text-dark/80">{item.subtitle}</p>
                                                            </div>

                                                            <button
                                                                type="button"
                                                                onClick={() => removeItem(item.id)}
                                                                className="shrink-0 text-brand-danger"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>

                                                        <div className="mt-3 flex items-center justify-between">
                                                            <p className="text-base font-extrabold text-brand-text-dark">₹{item.price * item.quantity}</p>
                                                            <QuantityControl
                                                                item={item}
                                                                onDecrease={() => updateQuantity(item.id, -1)}
                                                                onIncrease={() => updateQuantity(item.id, 1)}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Continue Shopping */}
                                    <div className="border-t border-brand-border-light py-4 px-6 text-sm">
                                        <Link to="/menu" className="flex items-center gap-1.5 w-fit text-xs sm:text-sm font-semibold py-2 px-4 border border-brand-primary rounded-md text-brand-primary cursor-pointer">
                                            <ArrowLeft size={18} />
                                            Continue Shopping
                                        </Link>
                                    </div>
                                </div>

                                {/* RECOMMENDED */}
                                <section className="mt-8">
                                    <div className="flex items-end justify-between gap-3">
                                        <div className="flex items-start gap-3">
                                            <div>
                                                <h2 className="text-2xl font-black font-serif leading-tight text-brand-text-dark sm:text-3xl">You May Also Like</h2>
                                                <p className="text-xs text-brand-text-dark/65 sm:text-sm">Add more favourites to your cart!</p>
                                            </div>
                                        </div>

                                        <Link
                                            to="/menu"
                                            className="flex shrink-0 items-center gap-1 text-sm font-medium text-brand-primary-dark hover:underline"
                                        >
                                            View All
                                            <ArrowRight size={18} />
                                        </Link>
                                    </div>

                                    <div className="rk-no-scrollbar mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                                        {recommendedProducts.map((product) => (
                                            <CartProductCard key={product.id} product={product} onAdd={addRecommendedProduct} />
                                        ))}
                                    </div>
                                </section>
                            </div>

                            {/* RIGHT SIDEBAR */}
                            <aside className="space-y-4 lg:sticky lg:top-24">
                                <div className="rounded-xl border border-brand-border-light bg-brand-surface p-5 sm:p-6">
                                    <div className="flex items-center gap-3">
                                        <FileText size={23} className="text-brand-text-dark" />
                                        <h2 className="text-xl font-black text-brand-text-dark">Order Summary</h2>
                                    </div>

                                    <div className="mt-6 space-y-4">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-brand-text-dark">
                                                Items Total ({itemsCount} {itemsCount === 1 ? "item" : "items"})
                                            </span>
                                            <span className="font-bold text-brand-text-dark">₹{itemsTotal.toFixed(2)}</span>
                                        </div>

                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-brand-text-dark">Delivery Charge</span>
                                            <span className="font-bold text-brand-text-dark">₹{deliveryCharge.toFixed(2)}</span>
                                        </div>

                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-brand-text-dark">Discount</span>
                                            <span className="font-bold text-brand-success">- ₹{discount.toFixed(2)}</span>
                                        </div>

                                        <div className="border-t border-brand-border-light pt-4">
                                            <div className="flex items-center justify-between">
                                                <span className="text-lg font-extrabold text-brand-text-dark">Total Amount</span>
                                                <span className="text-xl font-extrabold text-brand-danger">₹{totalAmount.toFixed(2)}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => navigate("/checkout")}
                                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-brand-primary px-4 py-3 text-base font-bold text-black transition-colors hover:bg-brand-primary-hover"
                                    >
                                        <LockKeyhole size={18} />
                                        Complete Order
                                        <ArrowRight size={18} />
                                    </button>

                                    <p className="mt-3 text-center text-xs text-brand-text-dark/60">You will fill delivery details on next page</p>
                                </div>

                                {/* Coupon */}
                                <div className="rounded-xl border border-brand-border-light bg-brand-surface p-5">
                                    <div className="flex items-center gap-2">
                                        <Tag size={22} className="text-brand-primary-dark" />
                                        <h3 className="font-bold text-brand-text-dark">Have a Coupon Code?</h3>
                                    </div>

                                    <div className="mt-4 flex gap-2">
                                        <input
                                            type="text"
                                            value={couponCode}
                                            onChange={(event) => setCouponCode(event.target.value)}
                                            placeholder="Enter coupon code"
                                            disabled={couponApplied}
                                            className="border border-brand-border-light py-2 rounded-md pl-4 min-w-0 bg-white text-brand-text-dark text-sm"
                                        />
                                        <button
                                            type="button"
                                            onClick={handleApplyCoupon}
                                            disabled={couponApplied || !couponCode.trim()}
                                            className="rounded-md bg-brand-primary px-4 text-sm font-bold text-black transition-colors hover:bg-brand-primary-hover disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                                        >
                                            {couponApplied ? "Applied" : "Apply"}
                                        </button>
                                    </div>

                                    {couponApplied && (
                                        <p className="mt-2 flex items-center gap-1 text-xs font-semibold text-brand-success">
                                            <CheckCircle2 size={14} />
                                            Coupon applied successfully.
                                        </p>
                                    )}
                                </div>

                                {/* Delivery */}
                                <div className="rounded-xl border border-brand-border-light bg-brand-surface p-5">
                                    <div className="flex gap-4">
                                        <Truck size={34} strokeWidth={1.8} className="shrink-0 text-brand-text-dark" />
                                        <div>
                                            <h3 className="text-xl font-bold text-brand-text-dark">Way to Deliver</h3>
                                            <p className="mt-0.5 text-sm text-brand-text-dark/70">
                                                Delivery available within 10 KM of Simri Bakhtiyarpur
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-5 flex gap-3 border-t border-brand-border-light pt-5">
                                        <MapPin size={24} className="shrink-0 text-brand-danger" />

                                        <p className="text-sm font-medium leading-relaxed text-brand-text-dark">
                                            Simri Bakhtiyarpur, Kusmi, Sarvela, Paharpur, Phensa and
                                            nearby areas.
                                        </p>
                                    </div>
                                </div>

                                {/* Delivery Banner */}
                                <div className="relative overflow-hidden rounded-xl bg-brand-primary px-5 py-5">
                                    <div className="flex items-center gap-4">
                                        <Bike size={48} strokeWidth={1.7} className="shrink-0 text-black" />
                                        <div>
                                            <p className="font-serif text-xl font-black italic leading-tight text-black sm:text-2xl">
                                                Good Food
                                                <br />
                                                Reaches You
                                                <br />
                                                Faster!
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </aside>
                        </div>
                    )}
                </div>
            </section>

            {/* SERVICE BAR */}
            <section className="rk-section-dark py-5 sm:py-6">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4">
                        <div className="flex items-center gap-3 px-3 py-3 sm:px-5 lg:justify-center">
                            <span className="text-3xl">🍃</span>
                            <div>
                                <h3 className="text-sm font-bold text-white sm:text-base">Fresh Ingredients</h3>
                                <p className="text-[10px] text-brand-text-muted sm:text-xs">Always Fresh, Always Tasty</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 border-l border-brand-border px-3 py-3 sm:px-5 lg:justify-center">
                            <CheckCircle2 size={34} strokeWidth={1.8} className="shrink-0 text-brand-primary" />
                            <div>
                                <h3 className="text-sm font-bold text-white sm:text-base"> Hygienic Food</h3>
                                <p className="text-[10px] text-brand-text-muted sm:text-xs">Prepared with Care </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 border-t border-brand-border px-3 py-3 sm:border-l sm:px-5 lg:justify-center lg:border-t-0">
                            <Crown size={34} strokeWidth={1.8} className="shrink-0 text-brand-primary" />

                            <div>
                                <h3 className="text-sm font-bold text-white sm:text-base">Great Taste</h3>
                                <p className="text-[10px] text-brand-text-muted sm:text-xs">Loved by Everyone</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 border-l border-t border-brand-border px-3 py-3 sm:px-5 lg:justify-center lg:border-t-0">
                            <Bike size={35} strokeWidth={1.8} className="shrink-0 text-brand-primary" />

                            <div>
                                <h3 className="text-sm font-bold text-white sm:text-base">Fast Delivery</h3>
                                <p className="text-[10px] text-brand-text-muted sm:text-xs">Under 10 KM</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
};


export default Cart;