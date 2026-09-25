import { supabase } from "../src/config/supabase.js";

const products = [
    ["chicken-roll", "Chicken Roll", "rolls", 60, 35],
    ["chicken-egg-roll", "Chicken Egg Roll", "rolls", 70, 40],
    ["paneer-roll", "Paneer Roll", "rolls", 70, 38],
    ["egg-roll", "Egg Roll", "rolls", 40, 22],
    ["veg-roll", "Veg Roll", "rolls", 30, 16],
    ["double-chicken-roll", "Double Chicken Roll", "rolls", 80, 45],
    ["chicken-biryani", "Chicken Biryani", "biryani", 120, 70],
    ["mutton-biryani", "Mutton Biryani", "biryani", 200, 125],
    ["egg-biryani", "Egg Biryani", "biryani", 100, 55],
    ["veg-biryani", "Veg Biryani", "biryani", 90, 45],
    ["paneer-biryani", "Paneer Biryani", "biryani", 110, 58],
    ["chicken-hyderabadi-biryani", "Chicken Hyderabadi Biryani", "biryani", 150, 82],
    ["chicken-momos", "Chicken Momos (10 Pcs)", "momos", 60, 32],
    ["veg-momos", "Veg Momos (10 Pcs)", "momos", 50, 25],
    ["paneer-momos", "Paneer Momos (10 Pcs)", "momos", 70, 36],
    ["fried-momos", "Fried Momos (10 Pcs)", "momos", 70, 37],
    ["chilli-momos", "Chilli Momos (10 Pcs)", "momos", 90, 48],
    ["tandoori-momos", "Tandoori Momos (10 Pcs)", "momos", 100, 52],
    ["chicken-fried", "Chicken Fried (4 Pcs)", "chicken", 100, 58],
    ["chilli-chicken", "Chilli Chicken (1/2 Kg)", "chicken", 120, 70],
    ["chicken-lollipop", "Chicken Lollipop (6 Pcs)", "chicken", 140, 78],
    ["chicken-wings", "Chicken Wings (6 Pcs)", "chicken", 120, 68],
    ["chicken-popcorn", "Chicken Popcorn (1/2 Kg)", "chicken", 90, 49],
    ["chicken-chilly-dry", "Chicken Chilly Dry (1/2 Kg)", "chicken", 120, 66],
    ["french-fries", "French Fries", "snacks", 70, 30],
    ["chicken-nuggets", "Chicken Nuggets (6 Pcs)", "snacks", 90, 42],
    ["onion-rings", "Onion Rings", "snacks", 60, 26],
    ["veg-cutlet", "Veg Cutlet (2 Pcs)", "snacks", 50, 23],
    ["cold-drink", "Cold Drink (250 ml)", "beverages", 20, 10],
    ["masala-lemonade", "Masala Lemonade (250 ml)", "beverages", 40, 18],
    ["iced-tea", "Iced Tea (250 ml)", "beverages", 50, 22],
    ["water-bottle", "Water Bottle (500 ml)", "beverages", 15, 7]
].map(([slug, name, category, price, cost], index) => ({ slug, name, category, categories: [category], price, cost_price: cost, is_active: true, sort_order: index }));

const { error } = await supabase.from("products").upsert(products, { onConflict: "slug", ignoreDuplicates: true });

if (error) throw error;
console.log(`Seeded ${products.length} products. Upload images from the admin panel.`);
