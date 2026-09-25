import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Crown, ShoppingCart } from "lucide-react";
import { api } from "../../lib/api";
import { useCart } from "../../context/CartContext";

const PopularRolls = () => {
    const { addItem } = useCart();
    const [rolls, setRolls] = useState([]);

    useEffect(() => {
        api.products
            .list()
            .then(({ products }) => setRolls(products.filter((p) => p.category === "rolls").slice(0, 6)))
            .catch(() => { });
    }, []);

    return (
        <section className="rk-section-cream overflow-hidden">
            <div className="rk-container">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="flex items-center justify-center gap-2">
                            <h2 className="text-center font-serif text-3xl font-black leading-none tracking-tight text-brand-text-dark sm:text-left md:text-4xl">
                                Our Popular Rolls
                            </h2>
                        </div>

                        <p className="mt-1 text-center text-sm font-medium text-brand-text-dark/80 sm:text-left sm:text-base">
                            Customer Favorites, Always a Great Choice!
                        </p>
                    </div>

                    <Link
                        to="/menu"
                        className="mx-auto flex cursor-pointer items-center gap-1 rounded-md bg-brand-primary px-3 py-2 text-xs font-semibold text-black sm:mx-0 sm:text-sm"
                    >
                        View Full Menu
                        <ArrowRight size={15} />
                    </Link>
                </div>

                <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                    {rolls.map((roll) => (
                        <PopularRollCard
                            key={roll.id}
                            roll={roll}
                            onAdd={() => addItem(roll)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

const PopularRollCard = ({ roll, onAdd }) => {
    const [isAdded, setIsAdded] = useState(false);

    const handleAdd = () => {
        onAdd();
        setIsAdded(true);

        window.setTimeout(() => {
            setIsAdded(false);
        }, 700);
    };

    return (
        <article
            className={`group overflow-hidden rounded-xl border bg-brand-surface transition-all duration-300 
                ${isAdded
                    ? "scale-[1.015] border-brand-primary shadow-[0_0_0_3px_rgba(255,193,7,0.18),0_8px_24px_rgba(0,0,0,0.12)]"
                    : "border-brand-border-light hover:-translate-y-1 hover:border-brand-primary/40"
                }`
            }
        >
            <div className="aspect-[1.55/1] overflow-hidden bg-brand-dark">
                {roll.image_url ? (
                    <img
                        src={roll.image_url}
                        alt={roll.name}
                        className={`h-full w-full object-cover transition-transform duration-500 ${isAdded
                            ? "scale-105"
                            : "group-hover:scale-105"
                            }`
                        }
                    />
                ) : (
                    <div className="grid h-full place-items-center text-5xl">🌯</div>
                )}
            </div>

            <div className="p-2.5 sm:p-3">
                <h3 className="truncate text-sm font-bold text-brand-text-dark sm:text-base">{roll.name}</h3>
                <p className="mt-1 text-xl font-extrabold text-brand-danger">₹{roll.price}</p>

                <button
                    type="button"
                    onClick={handleAdd}
                    className={`mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-md px-3 py-2.5 text-sm font-semibold transition-all duration-200 
                        ${isAdded
                            ? "scale-[0.98] bg-brand-success text-white"
                            : "bg-brand-primary text-black hover:bg-brand-primary-hover"
                        }`
                    }
                >
                    <ShoppingCart size={17} className={`transition-transform duration-300 ${isAdded ? "scale-125" : ""}`} />
                    <span>
                        {isAdded ? "Added ✓" : "Add to Cart"}
                    </span>
                </button>
            </div>
        </article>
    );
};

export default PopularRolls;