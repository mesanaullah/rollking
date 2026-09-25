import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Crown, ShoppingCart } from "lucide-react";
import { api } from "../../lib/api";
import { useCart } from "../../context/CartContext";

const PopularRolls = () => {
    const { addItem } = useCart();
    const [rolls, setRolls] = useState([]);

    useEffect(() => {
        api.products.list().then(({ products }) => (
            setRolls(products.filter((p) => p.category === "rolls").slice(0, 6))
        ).catch(() => { }))
    }, []);

    return (
        <section className="rk-section-cream overflow-hidden">
            <div className="rk-container">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"><div>
                    <div className="flex items-center gap-2">
                        <Crown size={24} className="fill-brand-primary text-brand-primary" />
                        <h2 className="text-center font-serif text-3xl font-black leading-none tracking-tight text-brand-text-dark sm:text-left md:text-4xl">Our Popular Rolls</h2>
                    </div>
                    <p className="mt-1 text-center text-sm font-medium text-brand-text-dark/80 sm:text-left sm:text-base">Customer Favorites, Always a Great Choice!</p>
                </div>
                    <Link
                        to="/menu"
                        className="mx-auto flex items-center gap-1 rounded-md bg-brand-primary px-3 py-2 text-xs font-semibold text-black sm:mx-0 sm:text-sm cursor-pointer"
                    >
                        View Full Menu <ArrowRight size={15} />
                    </Link>
                </div>
                <div className="my-6 grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                    {rolls.map((roll) => (
                        <article key={roll.id} className="group overflow-hidden rounded-xl border border-brand-border-light bg-brand-surface">
                            <div className="aspect-[1.55/1] overflow-hidden bg-brand-dark">
                                {roll.image_url ? <img src={roll.image_url} alt={roll.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /> : <div className="grid h-full place-items-center text-5xl">🌯</div>}
                            </div>

                            <div className="p-2.5 sm:p-3">
                                <h3 className="truncate text-sm font-bold text-brand-text-dark sm:text-base">{roll.name}</h3>
                                <p className="mt-1 text-xl font-extrabold text-brand-danger">₹{roll.price}</p>
                                <button
                                    type="button"
                                    onClick={() => addItem(roll)}
                                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-brand-primary px-3 py-2.5 text-sm font-semibold cursor-pointer text-black hover:bg-brand-primary-hover"
                                >
                                    <ShoppingCart size={17} />Add to Cart
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
};
export default PopularRolls;
