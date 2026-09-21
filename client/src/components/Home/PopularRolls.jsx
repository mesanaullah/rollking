import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Crown, ShoppingCart } from "lucide-react";

const PopularRolls = ({ onAddToCart }) => {
    const rolls = [
        {
            id: 1,
            name: "Chicken Roll",
            price: 60,
            image: "/rolls/chicken-roll.jpg",
        },
        {
            id: 2,
            name: "Chicken Egg Roll",
            price: 70,
            image: "/rolls/chicken-egg-roll.jpg",
        },
        {
            id: 3,
            name: "Paneer Roll",
            price: 70,
            image: "/rolls/paneer-roll.jpg",
        },
        {
            id: 4,
            name: "Egg Roll",
            price: 40,
            image: "/rolls/egg-roll.jpg",
        },
        {
            id: 5,
            name: "Veg Roll",
            price: 30,
            image: "/rolls/veg-roll.jpg",
        },
        {
            id: 6,
            name: "Double Chicken Roll",
            price: 80,
            image: "/rolls/double-chicken-roll.jpg",
        },
    ];

    const handleAddToCart = (roll) => {
        if (onAddToCart) {
            onAddToCart(roll);
            return;
        }

        console.log("Added to cart:", roll);
    };

    return (
        <section className="rk-section-cream overflow-hidden">
            <div className="rk-container">

                {/* HEADER */}
                <div className=" max-w-7xl mx-auto flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-start justify-center sm:justify-start gap-3">
                        <div>
                            <h2 className="text-3xl md:text-4xl text-center sm:text-start font-black font-serif leading-none tracking-tight text-brand-text-dark">Our Popular Rolls</h2>
                            <p className="mt-1 text-sm sm:text-base font-medium text-brand-text-dark/80 text-center">
                                Customer Favorites, Always a Great Choice!
                            </p>
                        </div>
                    </div>

                    {/* Full Menu */}
                    <div className="flex w-full sm:w-fit justify-center sm:justify-end">
                        <Link to="/menu" className="flex items-center gap-1 text-xs sm:text-sm font-medium text-brand-dark hover:underline bg-brand-primary px-3 py-1.5 rounded-md">
                            <span>View Full Menu</span>
                            <ArrowRight size={15} strokeWidth={1.5} />
                        </Link>
                    </div>
                </div>

                {/* PRODUCTS */}
                <div className=" max-w-7xl mx-auto rk-no-scrollbar my-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-4 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-3 xl:grid-cols-6">
                    {rolls.map((roll) => (
                        <article key={roll.id} className="group min-w-61.25 snap-start overflow-hidden rounded-xl border border-brand-border-light bg-brand-surface transition-all duration-300 hover:-translate-y-1 hover:border-brand-primary/40 sm:min-w-0">
                            <div className="relative aspect-[1.55/1] overflow-hidden bg-brand-dark">
                                <img
                                    src={roll.image}
                                    alt={roll.name}
                                    loading="lazy"
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>

                            {/* Product Content */}
                            <div className="flex flex-col p-2.5 sm:p-3">
                                <h3 className="min-h-6 truncate text-[16px] font-extrabold leading-tight text-brand-text-dark sm:text-[17px]">{roll.name}</h3>
                                <p className="mt-1 text-2xl font-black leading-none text-brand-danger">₹{roll.price}</p>

                                <button
                                    type="button"
                                    onClick={() => handleAddToCart(roll)}
                                    className="mt-3 flex w-full items-center justify-center gap-2 rounded-md bg-brand-primary px-3 py-2.5 text-[15px] font-bold text-black transition-all duration-200 hover:bg-brand-primary-hover active:scale-[0.98]"
                                >
                                    <ShoppingCart size={19} strokeWidth={2} />
                                    <span>Add to Cart</span>
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularRolls;