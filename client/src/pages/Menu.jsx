import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Crown, Minus, Plus, Search, ShoppingCart } from "lucide-react";
import { api } from "../lib/api";
import { useCart } from "../context/CartContext";


const categoryMeta = {
    rolls: ["Rolls", "Freshly rolled, full of flavour!", "🌯"],
    biryani: ["Biryani", "A royal taste in every bite!", "🍛"],
    momos: ["Momos", "Soft, Juicy, Simply Delicious!", "🥟"],
    chicken: ["Chicken", "For true chicken lovers!", "🍗"],
    snacks: ["Snacks", "Perfect for small cravings!", "🍟"],
    beverages: ["Beverages", "Cool down your mood!", "🥤"],
};

function groupProducts(products) {
    const groups = {};

    for (const product of products) {
        const category = product.category || "other";

        if (!groups[category]) {
            groups[category] = {
                id: category,
                title: categoryMeta[category]?.[0] || category,
                subtitle: categoryMeta[category]?.[1] || "Delicious choices!",
                emoji: categoryMeta[category]?.[2] || "🍽️",
                products: [],
            };
        }

        groups[category].products.push({
            ...product,
            image: product.image_url || "",
        });
    }

    return Object.values(groups);
}

// const MenuProductCard = ({ product, quantity, onIncrease, onDecrease, onAdd, }) => (
//     <article className="group overflow-hidden rounded-xl border border-brand-border-light bg-brand-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40">
//         <div className="aspect-[1.55/1] overflow-hidden bg-brand-dark">
//             {product.image ? (
//                 <img
//                     src={product.image}
//                     alt={product.name}
//                     loading="lazy"
//                     className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
//                 />
//             ) : (
//                 <div className="flex h-full items-center justify-center text-5xl">
//                     🍽️
//                 </div>
//             )}
//         </div>

//         <div className="p-2 sm:p-2.5">
//             <h3 className="truncate text-[13px] sm:text-[14px] font-bold leading-tight text-brand-text-dark">{product.name}</h3>
//             <p className="mt-1.5 text-sm sm:text-[18px] font-extrabold leading-none text-brand-danger">₹{product.price}</p>

//             <div className="mt-2 flex h-6 items-center justify-center rounded-md border border-brand-border-light bg-white sm:h-8">
//                 <button
//                     type="button"
//                     onClick={onDecrease}
//                     disabled={quantity === 0}
//                     className="flex h-full w-1/3 items-center justify-center text-brand-dark disabled:opacity-50 cursor-pointer"
//                 >
//                     <Minus size={14} />
//                 </button>

//                 <span className="flex h-full w-1/3 items-center justify-center border-x border-brand-border-light text-xs font-bold sm:text-sm text-brand-dark">{quantity}</span>

//                 <button
//                     type="button"
//                     onClick={onIncrease}
//                     className="flex h-full w-1/3 items-center justify-center text-brand-dark cursor-pointer"
//                 >
//                     <Plus size={14} />
//                 </button>
//             </div>

//             <button
//                 type="button"
//                 onClick={onAdd}
//                 className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-md bg-brand-primary px-2 py-2 text-xs font-semibold text-black hover:bg-brand-primary-hover sm:text-sm cursor-pointer"
//             >
//                 <ShoppingCart size={16} />
//                 Add to Cart
//             </button>
//         </div>
//     </article>
// );

const MenuProductCard = ({ product, quantity, onIncrease, onDecrease, onAdd, }) => {
    const [isAdded, setIsAdded] = useState(false);

    const handleAdd = () => {
        onAdd();

        setIsAdded(true);

        window.setTimeout(() => {
            setIsAdded(false);
        }, 700);
    };

    return (
        <article className={`group overflow-hidden rounded-xl border bg-brand-surface transition-all duration-300 ${isAdded
            ? "border-brand-primary shadow-[0_0_0_3px_rgba(255,193,7,0.18),0_8px_24px_rgba(0,0,0,0.12)] scale-[1.015]"
            : "border-brand-border-light hover:-translate-y-1 hover:border-brand-primary/40"
            }`
        }
        >
            <div className="aspect-[1.55/1] overflow-hidden bg-brand-dark">
                {product.image ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className={`h-full w-full object-cover transition-transform duration-500 ${isAdded
                            ? "scale-105"
                            : "group-hover:scale-105"
                            }`
                        }
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-5xl">🍽️ </div>
                )}
            </div>

            <div className="p-2 sm:p-2.5">
                <h3 className="truncate text-[13px] font-bold leading-tight text-brand-text-dark sm:text-[14px]">{product.name}</h3>
                <p className="mt-1.5 text-sm font-extrabold leading-none text-brand-danger sm:text-[18px]">₹{product.price}</p>
                <div className="mt-2 flex h-6 items-center justify-center rounded-md border border-brand-border-light bg-white sm:h-8">
                    <button
                        type="button"
                        onClick={onDecrease}
                        disabled={quantity === 0}
                        className="flex h-full w-1/3 cursor-pointer items-center justify-center text-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <Minus size={14} />
                    </button>

                    <span className="flex h-full w-1/3 items-center justify-center border-x border-brand-border-light text-xs font-bold text-brand-dark sm:text-sm">{quantity}</span>

                    <button
                        type="button"
                        onClick={onIncrease}
                        className="flex h-full w-1/3 cursor-pointer items-center justify-center text-brand-dark"
                    >
                        <Plus size={14} />
                    </button>
                </div>

                <button
                    type="button"
                    onClick={handleAdd}
                    className={`mt-2 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md px-2 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${isAdded
                        ? "bg-brand-success text-white scale-[0.98]"
                        : "bg-brand-primary text-black hover:bg-brand-primary-hover"
                        }`
                    }
                >
                    <ShoppingCart size={16} className={`transition-transform duration-300 ${isAdded ? "scale-125" : ""}`} />
                    <span> {isAdded ? "Added ✓" : "Add to Cart"}</span>
                </button>
            </div>
        </article>
    );
};

const Menu = () => {
    const { items, addItem, increment, decrement, itemsCount } = useCart();
    const [products, setProducts] = useState([]);
    const [activeCategory, setActiveCategory] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        api.products
            .list()
            .then(({ products }) => setProducts(products))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const quantities = useMemo(
        () => Object.fromEntries(items.map((item) => [item.id, item.quantity])),
        [items]
    );

    const sections = useMemo(() => groupProducts(products), [products]);
    const categories = useMemo(() => {
        const uniqueCategories = [
            ...new Set(products.map((product) => product.category?.trim()).filter(Boolean)),
        ];

        return [
            {
                id: "all",
                name: "All",
                emoji: "🍽️",
            },
            ...uniqueCategories.sort((a, b) => a.localeCompare(b))
                .map((category) => ({
                    id: category,
                    name: categoryMeta[category]?.[0] || category.charAt(0).toUpperCase() + category.slice(1),
                    emoji: categoryMeta[category]?.[2] || "🍽️",
                })),
        ];
    }, [products]);

    const filteredSections = useMemo(() => sections.map((section) => ({
        ...section,
        products: section.products.filter(
            (p) => (activeCategory === "all" || p.categories?.includes(activeCategory) || p.category === activeCategory) && p.name.toLowerCase().includes(searchQuery.toLowerCase())
        ),
    }))
        .filter((section) => section.products.length),
        [sections, activeCategory, searchQuery]
    );

    return (
        <main className="bg-brand-surface-soft">

            {/* Hero */}
            <section className="relative min-h-90 overflow-hidden bg-brand-dark sm:min-h-115">
                <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/lyyvf2pr/image/upload/v1790335672/rollking_menu_hero.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-black/15" />
                <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/60 to-black/10" />

                <div className="rk-container relative mx-auto flex min-h-90 max-w-7xl items-center px-4 sm:min-h-115 sm:px-6 lg:px-8">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="h-0.75 w-10 rounded-full bg-brand-primary sm:w-14" />
                            <Crown size={24} className="fill-brand-primary text-brand-primary" />
                            <span className="h-0.75 w-10 rounded-full bg-brand-primary sm:w-14" />
                        </div>

                        <h1 className="mt-2 text-[clamp(3.8rem,10vw,7.8rem)] font-serif font-black uppercase leading-[0.82] tracking-tighter text-white">
                            Our <br /> <span className="text-brand-primary">Menu</span>
                        </h1>

                        <div className="mt-2 flex items-center gap-3">
                            <span className="hidden sm:block h-0.75 w-8 rounded-full bg-brand-primary sm:w-12" />
                            <p className="text-base italic text-white sm:text-xl">Good Food, Good Mood!</p>
                            <span className="hidden sm:block h-0.75 w-8 rounded-full bg-brand-primary sm:w-12" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Filters + Search */}
            <section className="border-b border-brand-border-light bg-brand-surface/95 py-3">
                <div className="rk-container">
                    <div className="flex gap-2 overflow-x-auto py-2 rk-no-scrollbar">
                        {categories.map((category) => (
                            <button
                                key={category.id}
                                type="button"
                                onClick={() => setActiveCategory(category.id)}
                                className={`flex shrink-0 items-center gap-1.5 rounded-md px-4 py-2 text-sm font-medium cursor-pointer 
                                    ${activeCategory === category.id
                                        ? "bg-brand-primary text-black"
                                        : "border border-brand-primary/20 bg-brand-surface-soft text-brand-text-dark"
                                    }`
                                }
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>

                    <div className="mt-2 flex items-center rounded-md border border-brand-border-light bg-white px-3">
                        <Search size={16} className="text-brand-text-muted" />
                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search for your favourite food..."
                            className="w-full bg-transparent px-3 py-2 text-sm text-brand-dark outline-none"
                        />
                    </div>
                </div>
            </section>

            {/* Products */}
            <div className="rk-container py-6 sm:py-10">
                {loading ? (
                    <div className="py-24 text-center text-brand-text-dark/60">
                        Loading menu...
                    </div>
                ) : error ? (
                    <div className="rounded-xl border border-brand-danger/30 bg-brand-danger/5 p-8 text-center text-brand-danger">
                        {error}
                    </div>
                ) : filteredSections.length ? (
                    <div className="space-y-9 sm:space-y-11">
                        {filteredSections.map((section) => (
                            <section
                                key={section.id}
                                id={section.id}
                                className="scroll-mt-24"
                            >
                                <div className="mb-3 flex items-center justify-between gap-3">
                                    <div className="flex min-w-0 items-center gap-2">
                                        <h2 className="text-2xl font-serif font-black leading-none text-brand-dark sm:text-3xl">{section.title}</h2>
                                        <p className="hidden truncate text-sm italic text-brand-text-dark/80 sm:block">{section.subtitle}</p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setActiveCategory(section.id)}
                                        className="rounded-md bg-brand-primary px-3 py-2 text-xs font-semibold text-black cursor-pointer"
                                    >
                                        View All →
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                                    {section.products.map((product) => (
                                        <MenuProductCard
                                            key={product.id}
                                            product={product}
                                            quantity={quantities[product.id] || 0}
                                            onIncrease={() => increment(product.id)}
                                            onDecrease={() => decrement(product.id)}
                                            onAdd={() => addItem(product)}
                                        />
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>
                ) : (
                    <div className="py-24 text-center">
                        <h2 className="text-2xl font-black text-brand-text-dark">
                            No items found
                        </h2>
                        <button
                            type="button"
                            onClick={() => {
                                setSearchQuery("");
                                setActiveCategory("all");
                            }}
                            className="rk-btn-primary mt-5"
                        >
                            View All Items
                        </button>
                    </div>
                )}
            </div>

            {/* Floating cart button */}
            {itemsCount > 0 && (
                <Link
                    to="/cart"
                    className="hidden sm:flex fixed bottom-5 right-5 z-40 items-center gap-2 rounded-full bg-brand-primary px-4 py-3 font-bold text-black shadow-xl cursor-pointer"
                >
                    <ShoppingCart size={24} />
                    <span className="hidden sm:block">View Cart ({itemsCount})</span>
                </Link>
            )}
        </main>
    );
};

export default Menu;