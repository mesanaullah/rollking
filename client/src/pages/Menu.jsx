import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowRight,
    Bike,
    ChevronRight,
    Crown,
    Minus,
    Plus,
    Search,
    ShoppingCart,
} from "lucide-react";

const categories = [
    { id: "all", name: "All", emoji: "🍽️" },
    { id: "rolls", name: "Rolls", emoji: "🌯" },
    { id: "biryani", name: "Biryani", emoji: "🍛" },
    { id: "momos", name: "Momos", emoji: "🥟" },
    { id: "chicken", name: "Chicken", emoji: "🍗" },
    { id: "veg", name: "Veg", emoji: "🥬" },
    { id: "egg", name: "Egg", emoji: "🥚" },
    { id: "snacks", name: "Snacks", emoji: "🍟" },
    { id: "beverages", name: "Beverages", emoji: "🥤" },
];

const menuSections = [
    {
        id: "rolls",
        title: "Rolls",
        subtitle: "Freshly rolled, full of flavour!",
        emoji: "🌯",
        products: [
            { id: "chicken-roll", name: "Chicken Roll", price: 60, image: "/menu/rolls/chicken-roll.jpg", categories: ["rolls", "chicken"] },
            { id: "chicken-egg-roll", name: "Chicken Egg Roll", price: 70, image: "/menu/rolls/chicken-egg-roll.jpg", categories: ["rolls", "chicken", "egg"] },
            { id: "paneer-roll", name: "Paneer Roll", price: 70, image: "/menu/rolls/paneer-roll.jpg", categories: ["rolls", "veg"] },
            { id: "egg-roll", name: "Egg Roll", price: 40, image: "/menu/rolls/egg-roll.jpg", categories: ["rolls", "egg"] },
            { id: "veg-roll", name: "Veg Roll", price: 30, image: "/menu/rolls/veg-roll.jpg", categories: ["rolls", "veg"] },
            { id: "double-chicken-roll", name: "Double Chicken Roll", price: 80, image: "/menu/rolls/double-chicken-roll.jpg", categories: ["rolls", "chicken"] },
        ],
    },
    {
        id: "biryani",
        title: "Biryani",
        subtitle: "A royal taste in every bite!",
        emoji: "🍛",
        products: [
            { id: "chicken-biryani", name: "Chicken Biryani", price: 120, image: "/menu/biryani/chicken-biryani.jpg", categories: ["biryani", "chicken"] },
            { id: "mutton-biryani", name: "Mutton Biryani", price: 200, image: "/menu/biryani/mutton-biryani.jpg", categories: ["biryani", "chicken"] },
            { id: "egg-biryani", name: "Egg Biryani", price: 100, image: "/menu/biryani/egg-biryani.jpg", categories: ["biryani", "egg"] },
            { id: "veg-biryani", name: "Veg Biryani", price: 90, image: "/menu/biryani/veg-biryani.jpg", categories: ["biryani", "veg"] },
            { id: "paneer-biryani", name: "Paneer Biryani", price: 110, image: "/menu/biryani/paneer-biryani.jpg", categories: ["biryani", "veg"] },
            { id: "chicken-hyderabadi-biryani", name: "Chicken Hyderabadi Biryani", price: 150, image: "/menu/biryani/chicken-hyderabadi-biryani.jpg", categories: ["biryani", "chicken"] },
        ],
    },
    {
        id: "momos",
        title: "Momos",
        subtitle: "Soft, Juicy, Simply Delicious!",
        emoji: "🥟",
        products: [
            { id: "chicken-momos", name: "Chicken Momos (10 Pcs)", price: 60, image: "/menu/momos/chicken-momos.jpg", categories: ["momos", "chicken"] },
            { id: "veg-momos", name: "Veg Momos (10 Pcs)", price: 50, image: "/menu/momos/veg-momos.jpg", categories: ["momos", "veg"] },
            { id: "paneer-momos", name: "Paneer Momos (10 Pcs)", price: 70, image: "/menu/momos/paneer-momos.jpg", categories: ["momos", "veg"] },
            { id: "fried-momos", name: "Fried Momos (10 Pcs)", price: 70, image: "/menu/momos/fried-momos.jpg", categories: ["momos"] },
            { id: "chilli-momos", name: "Chilli Momos (10 Pcs)", price: 90, image: "/menu/momos/chilli-momos.jpg", categories: ["momos"] },
            { id: "tandoori-momos", name: "Tandoori Momos (10 Pcs)", price: 100, image: "/menu/momos/tandoori-momos.jpg", categories: ["momos"] },
        ],
    },
    {
        id: "chicken",
        title: "Chicken",
        subtitle: "For true chicken lovers!",
        emoji: "🍗",
        products: [
            { id: "chicken-fried", name: "Chicken Fried (4 Pcs)", price: 100, image: "/menu/chicken/chicken-fried.jpg", categories: ["chicken"] },
            { id: "chilli-chicken", name: "Chilli Chicken (1/2 Kg)", price: 120, image: "/menu/chicken/chilli-chicken.jpg", categories: ["chicken"] },
            { id: "chicken-lollipop", name: "Chicken Lollipop (6 Pcs)", price: 140, image: "/menu/chicken/chicken-lollipop.jpg", categories: ["chicken"] },
            { id: "chicken-wings", name: "Chicken Wings (6 Pcs)", price: 120, image: "/menu/chicken/chicken-wings.jpg", categories: ["chicken"] },
            { id: "chicken-popcorn", name: "Chicken Popcorn (1/2 Kg)", price: 90, image: "/menu/chicken/chicken-popcorn.jpg", categories: ["chicken"] },
            { id: "chicken-chilly-dry", name: "Chicken Chilly Dry (1/2 Kg)", price: 120, image: "/menu/chicken/chicken-chilly-dry.jpg", categories: ["chicken"] },
        ],
    },
    {
        id: "snacks",
        title: "Snacks",
        subtitle: "Perfect for small cravings!",
        emoji: "🍟",
        products: [
            { id: "french-fries", name: "French Fries", price: 70, image: "/menu/snacks/french-fries.jpg", categories: ["snacks", "veg"] },
            { id: "chicken-nuggets", name: "Chicken Nuggets (6 Pcs)", price: 90, image: "/menu/snacks/chicken-nuggets.jpg", categories: ["snacks", "chicken"] },
            { id: "onion-rings", name: "Onion Rings", price: 60, image: "/menu/snacks/onion-rings.jpg", categories: ["snacks", "veg"] },
            { id: "veg-cutlet", name: "Veg Cutlet (2 Pcs)", price: 50, image: "/menu/snacks/veg-cutlet.jpg", categories: ["snacks", "veg"] },
        ],
    },
    {
        id: "beverages",
        title: "Beverages",
        subtitle: "Cool down your mood!",
        emoji: "🥤",
        products: [
            { id: "cold-drink", name: "Cold Drink (250 ml)", price: 20, image: "/menu/beverages/cold-drink.jpg", categories: ["beverages"] },
            { id: "masala-lemonade", name: "Masala Lemonade (250 ml)", price: 40, image: "/menu/beverages/masala-lemonade.jpg", categories: ["beverages"] },
            { id: "iced-tea", name: "Iced Tea (250 ml)", price: 50, image: "/menu/beverages/iced-tea.jpg", categories: ["beverages"] },
            { id: "water-bottle", name: "Water Bottle (500 ml)", price: 15, image: "/menu/beverages/water-bottle.jpg", categories: ["beverages"] },
        ],
    },
];

const MenuProductCard = ({ product, quantity, onIncrease, onDecrease, onAdd }) => {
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

            <div className="p-2 sm:p-2.5">
                <h3 className="truncate text-[13px] sm:text-[14px] font-bold leading-tight text-brand-text-dark">{product.name}</h3>
                <p className="mt-1.5 text-[16px] sm:text-[18px] font-black leading-none text-brand-danger">₹{product.price}</p>
                <div className="mt-2 flex h-7 items-center justify-center rounded-md border border-brand-border-light bg-white sm:h-8">
                    <button
                        type="button"
                        onClick={onDecrease}
                        disabled={quantity === 0}
                        className="flex h-full w-1/3 items-center justify-center text-brand-text-dark transition-colors hover:bg-brand-surface-soft disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                    >
                        <Minus size={14} strokeWidth={2} />
                    </button>

                    <span className="flex h-full w-1/3 items-center justify-center border-x border-brand-border-light text-xs font-bold text-brand-text-dark sm:text-sm">{quantity}</span>
                    <button
                        type="button"
                        onClick={onIncrease}
                        className="flex h-full w-1/3 items-center justify-center text-brand-text-dark transition-colors hover:bg-brand-surface-soft cursor-pointer"
                    >
                        <Plus size={14} strokeWidth={2} />
                    </button>
                </div>

                <button 
                type="button" 
                onClick={onAdd} 
                className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-md bg-brand-primary px-2 py-2 text-xs sm:text-sm font-bold text-black transition-colors hover:bg-brand-primary-hover cursor-pointer">
                    <ShoppingCart size={16} strokeWidth={2.3} />
                    Add to Cart
                </button>
            </div>
        </article>
    );
};

const MenuSection = ({ section, quantities, onIncrease, onDecrease, onAdd, onViewAll }) => {
    return (
        <section id={section.id} className="scroll-mt-24">
            <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                    {/* <span className="text-2xl sm:text-3xl leading-none">{section.emoji}</span> */}
                    <h2 className="text-2xl sm:text-3xl font-serif font-black leading-none tracking-tight text-brand-text-dark">{section.title}</h2>
                    <p className="hidden truncate text-sm font-medium italic text-brand-text-dark/70 sm:block">{section.subtitle}</p>
                </div>

                <button
                    type="button"
                    onClick={() => onViewAll(section.id)}
                    className="flex shrink-0 items-center gap-1 rounded-md bg-brand-primary px-3 py-2 text-xs sm:text-sm font-bold text-black transition-colors hover:bg-brand-primary-hover sm:px-4 cursor-pointer"
                >
                    View All
                    <ArrowRight size={16} strokeWidth={2.5} />
                </button>
            </div>

            <p className="mb-3 text-xs font-medium italic text-brand-text-dark/70 sm:hidden">{section.subtitle}</p>
            <div className={`grid gap-3 sm:gap-4 ${section.products.length <= 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-2 sm:grid-cols-3 xl:grid-cols-6"}`}>
                {section.products.map((product) => (
                    <MenuProductCard
                        key={product.id}
                        product={product}
                        quantity={quantities[product.id] || 0}
                        onIncrease={() => onIncrease(product)}
                        onDecrease={() => onDecrease(product)}
                        onAdd={() => onAdd(product)}
                    />
                ))}
            </div>
        </section>
    );
};

const Menu = () => {
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [quantities, setQuantities] = useState({});

    const normalizedSearch = searchQuery.trim().toLowerCase();

    const filteredSections = useMemo(() => {
        return menuSections
            .map((section) => {
                const products = section.products.filter((product) => {
                    const matchesCategory = activeCategory === "all" || product.categories.includes(activeCategory);
                    const matchesSearch = !normalizedSearch || product.name.toLowerCase().includes(normalizedSearch);
                    return matchesCategory && matchesSearch;
                });

                return { ...section, products };
            })
            .filter((section) => section.products.length > 0);
    }, [activeCategory, normalizedSearch]);

    const cartCount = Object.values(quantities).reduce((total, quantity) => total + quantity, 0);

    const handleIncrease = (product) => {
        setQuantities((current) => ({
            ...current,
            [product.id]: (current[product.id] || 0) + 1,
        }));
    };

    const handleDecrease = (product) => {
        setQuantities((current) => {
            const currentQuantity = current[product.id] || 0;

            if (currentQuantity <= 1) {
                const updated = { ...current };
                delete updated[product.id];
                return updated;
            }

            return {
                ...current,
                [product.id]: currentQuantity - 1,
            };
        });
    };

    const handleAddToCart = (product) => {
        setQuantities((current) => ({
            ...current,
            [product.id]: Math.max(current[product.id] || 0, 1),
        }));
    };

    const handleCategoryChange = (category) => {
        setActiveCategory(category);
        setSearchQuery("");
    };

    const handleViewAll = (sectionId) => {
        setActiveCategory(sectionId);
        setSearchQuery("");

        requestAnimationFrame(() => {
            document.getElementById(sectionId)?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        });
    };

    return (
        <>
            <main className="bg-brand-surface-soft">

                {/* MENU HERO */}
                <section className="relative min-h-55 overflow-hidden bg-brand-dark sm:min-h-70">
                    <div className="absolute inset-0 bg-[url('/menu/menu-hero.jpg')] bg-cover bg-center" />
                    <div className="absolute inset-0 bg-black/65" />
                    <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/60 to-black/20" />

                    <div className="rk-container mx-auto relative flex min-h-55  items-center sm:min-h-70">
                        <div className="">
                            <div className="flex items-center gap-2">
                                <span className="h-0.75 w-10 rounded-full bg-brand-primary sm:w-14" />
                                <Crown size={24} strokeWidth={1.8} className="fill-brand-primary text-brand-primary" />
                                <span className="h-0.75 w-10 rounded-full bg-brand-primary sm:w-14" />
                            </div>

                            <h1 className="mt-2 text-[clamp(3.8rem,10vw,7.8rem)] font-serif font-extrabold uppercase leading-[0.82] tracking-tighter text-brand-text">
                                Our <span className="text-brand-primary">Menu</span>
                            </h1>

                            <div className="mt-2 flex items-center gap-3">
                                <span className="h-0.75 w-8 rounded-full bg-brand-primary sm:w-12" />
                                <p className="text-base  sm:text-xl font-medium italic text-white">Good Food, Good Mood!</p>
                                <span className="h-0.75 w-8 rounded-full bg-brand-primary sm:w-12" />
                            </div>
                        </div>

                        <div className="absolute bottom-5 right-5 hidden lg:block max-w-47.5 rotate-[-5deg] text-center ">
                            <p className="font-serif text-2xl font-black italic leading-tight text-brand-primary">
                                Roll
                                <br />
                                Biryani
                                <br />
                                Momos
                                <br />
                                & More!
                            </p>
                        </div>
                    </div>
                </section>

                {/* MENU CONTROLS */}
                <section className="z-30 border-b border-brand-border-light bg-brand-surface/95 py-3 backdrop-blur-md">
                    <div className="rk-container">
                        <div className="flex gap-2 overflow-x-auto py-4 rk-no-scrollbar">
                            {categories.map((category) => {
                                const isActive = activeCategory === category.id;

                                return (
                                    <button
                                        key={category.id}
                                        type="button"
                                        onClick={() => handleCategoryChange(category.id)}
                                        className={`flex shrink-0 items-center gap-1.5 rounded-md px-4 py-2 text-sm font-semibold transition-all cursor-pointer ${isActive ? "bg-brand-primary text-black" : "bg-brand-surface-soft text-brand-text-dark hover:bg-brand-primary/20 border border-brand-primary/20"}`}
                                    >
                                        <span>{category.emoji}</span>
                                        {category.name}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="mt-3 flex items-center rounded-md border border-brand-border-light bg-white px-3">
                            <Search
                                size={16}
                                className="shrink-0 text-brand-text-muted"
                            />

                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(event) => setSearchQuery(event.target.value)}
                                placeholder="Search for your favourite food..."
                                className="h-10 w-full bg-transparent px-3 text-sm text-brand-text-dark outline-none placeholder:text-brand-text-muted"
                            />

                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery("")}
                                    className="shrink-0 px-2 text-xs font-bold text-brand-text-muted hover:text-brand-text-dark cursor-pointer"
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>
                </section>

                {/* MENU CONTENT */}
                <div className="rk-container py-6 sm:py-10">
                    {filteredSections.length > 0 ? (
                        <div className="space-y-9 sm:space-y-11">
                            {filteredSections.map((section) => (
                                <MenuSection
                                    key={section.id}
                                    section={section}
                                    quantities={quantities}
                                    onIncrease={handleIncrease}
                                    onDecrease={handleDecrease}
                                    onAdd={handleAddToCart}
                                    onViewAll={handleViewAll}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="flex min-h-87.5 flex-col items-center justify-center text-center">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-primary/15">
                                <Search size={35} className="text-brand-primary-dark" />
                            </div>
                            <h2 className="mt-5 text-2xl font-black text-brand-text-dark">No items found</h2>
                            <p className="mt-2 max-w-md text-sm text-brand-text-dark/65">
                                We couldn't find any food matching your search. Try another item or category.
                            </p>

                            <button
                                type="button"
                                onClick={() => {
                                    setSearchQuery("");
                                    setActiveCategory("all");
                                }}
                                className="rk-btn-primary mt-5 py-2 px-4 rounded-md font-semibold cursor-pointer">
                                View All Items
                            </button>
                        </div>
                    )}
                </div>

                {/* FLOATING CART */}
                {cartCount > 0 && (
                    <Link
                        to="/cart"
                        className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-brand-primary px-4 py-4 sm:py-3 font-extrabold text-black shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition-transform hover:-translate-y-1"
                    >
                        <div className="relative">
                            <ShoppingCart size={22} strokeWidth={2} />
                            <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-danger px-1 text-[10px] font-bold text-white">
                                {cartCount}
                            </span>
                        </div>

                        <span className="hidden sm:block text-sm">View Cart</span>
                    </Link>
                )}
            </main>
        </>
    );
};

export default Menu;