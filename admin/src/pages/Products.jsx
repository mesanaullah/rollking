import React, { useEffect, useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { adminApi } from "../lib";
import Swal from "sweetalert2";

const empty = {
    name: "",
    description: "",
    category: "",
    categories: [],
    price: "",
    cost_price: "",
    is_active: true,
    sort_order: 0,
};

const generateSlug = (value) => String(value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");


// INPUT 
const Input = ({ label, value, onChange, type = "text", min, required = true }) => (
    <label className="block">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-text-dark">
            {label} {required && <span className="ml-1 text-red-500">*</span>}
        </span>
        <input
            required={label !== "Sort Order"}
            type={type}
            value={value}
            min={min}
            onChange={(e) => onChange(e.target.value)}
            className="rk-input mt-2 text-sm"
        />
    </label>
);

export default function Products() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState("");
    const [categorySaving, setCategorySaving] = useState(false);
    const [categoryError, setCategoryError] = useState("");

    const [form, setForm] = useState(empty);
    const [file, setFile] = useState(null);
    const [editing, setEditing] = useState(null);
    const [open, setOpen] = useState(false);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    const load = async () => {
        const [productResponse, categoryResponse] = await Promise.all([
            adminApi.products.list(),
            adminApi.categories.list(),
        ]);

        setProducts(productResponse.products || []);
        setCategories(categoryResponse.categories || []);
    };

    useEffect(() => {
        load().catch((e) => setError(e.message));
    }, []);

    const save = async (e) => {
        e.preventDefault();
        setError("");
        setSaving(true);

        const isEditing = Boolean(editing);
        const fd = new FormData();

        Object.entries(form).forEach(([key, value]) => {
            if (key === "categories") {
                fd.append(key, JSON.stringify(value));

            } else if (key === "is_active") {
                fd.append(key, String(Boolean(value)));

            } else {
                fd.append(key, value ?? "");
            }
        });

        if (file) {
            fd.append("image", file);
        }

        try {
            if (isEditing) {
                await adminApi.products.update(editing, fd);

            } else {
                await adminApi.products.create(fd);
            }

            setOpen(false);
            setEditing(null);
            setForm(empty);
            setFile(null);

            await load();

            await Swal.fire({
                icon: "success",
                title: isEditing ? "Item Updated!" : "Item Added!",
                text: isEditing
                    ? "The menu item has been updated successfully."
                    : "The menu item has been added successfully.",
                confirmButtonText: "OK",
                confirmButtonColor: "#f59e0b",
            });

        } catch (err) {
            setError(err.message);

        } finally {
            setSaving(false);
        }
    };

    const handleCreateCategory = async (event) => {
        event.preventDefault();

        const name = newCategoryName.trim();
        if (name.length < 2) {
            setCategoryError("Category name must contain at least 2 characters.");
            return;
        }

        try {
            setCategorySaving(true);
            setCategoryError("");

            const response = await adminApi.categories.create({
                name,
                sort_order: 0,
                is_active: true,
            });

            const createdCategory = response.category;

            setCategories((current) => [...current, createdCategory].sort((a, b) => {
                if (a.sort_order !== b.sort_order) {
                    return a.sort_order - b.sort_order;
                }

                return a.name.localeCompare(b.name);
            }));

            setForm((current) => ({
                ...current,
                category: createdCategory.slug,
            }));

            setNewCategoryName("");
            setShowCategoryModal(false);

        } catch (error) {
            setCategoryError(
                error.message || "Unable to create category."
            );

        } finally {
            setCategorySaving(false);
        }
    };

    const handleCategoryChange = (event) => {
        const value = event.target.value;

        if (value === "__add_new_category__") {
            setShowCategoryModal(true);
            setCategoryError("");
            return;
        }

        setForm((current) => ({
            ...current,
            category: value,
        }));
    };

    const getCategoryName = (slug) => {
        const category = categories.find((item) => item.slug === slug);
        return category?.name || slug || "—";
    };

    const edit = (p) => {
        setEditing(p.id);
        setForm({
            name: p.name,
            description: p.description || "",
            category: p.category,
            categories: p.categories || [],
            price: p.price,
            cost_price: p.cost_price,
            is_active: p.is_active,
            sort_order: p.sort_order || 0,
        });
        setOpen(true);
    };

    const remove = async (id) => {
        const result = await Swal.fire({
            title: "Delete this item?",
            text: "This action cannot be undone.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#6b7280",
            confirmButtonText: "Yes, delete it",
            cancelButtonText: "Cancel",
        });

        if (!result.isConfirmed) return;

        try {
            await adminApi.products.remove(id);
            await load();

            await Swal.fire({
                title: "Deleted!",
                text: "The item has been deleted.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false,
            });
        } catch (err) {
            setError(err.message);
            await Swal.fire({
                title: "Delete failed",
                text: err.message || "Unable to delete the item.",
                icon: "error",
            });
        }
    };

    const openCreate = () => {
        setEditing(null);
        setForm(empty);
        setFile(null);
        setOpen(true);
    };


    return (
        <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 overflow-hidden rounded-xl border border-brand-border-light bg-brand-dark px-5 py-6 text-white sm:px-7 sm:py-7 lg:px-8">
                <div>
                    <div className="flex items-center gap-3">
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand-text-muted">Catalogue</p>
                    </div>
                    <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-brand-text"> Menu Items</h1>
                    <p className="mt-2 text-sm text-brand-text-soft">
                        Add, edit, price and manage availability.
                    </p>
                </div>

                <button
                    onClick={openCreate}
                    className="rk-btn-primary gap-2 text-sm">
                    <Plus size={18} />
                    <span className="font-bold uppercase tracking-wider">
                        Add Item
                    </span>
                </button>
            </div>

            {/* ERROR */}
            {error && (
                <div className="rounded-xl border border-brand-danger/30 bg-brand-danger/5 px-4 py-3 text-sm font-bold text-brand-danger">
                    {error}
                </div>
            )}

            {/* EMPTY STATE */}
            {products.length === 0 && !error && (
                <div className="rk-card-light grid place-items-center px-6 py-20 text-center">
                    <div className="grid h-16 w-16 place-items-center rounded-xl bg-brand-primary/15 text-3xl">🍽️</div>
                    <p className="mt-5 text-lg font-black text-brand-text-dark">
                        No menu items yet
                    </p>
                    <p className="mt-1 text-sm text-brand-text-dark/60">
                        Start building your menu by adding your first item.
                    </p>
                    <button onClick={openCreate} className="rk-btn-primary mt-6 text-sm">
                        <Plus size={16} />
                        <span className="font-black uppercase tracking-wider">
                            Add First Item
                        </span>
                    </button>
                </div>
            )}


            {/* PRODUCTS TABLE */}
            <div className="bg-white overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-225 text-left">
                        <thead>
                            <tr className="bg-brand-orange/15 text-brand-dark text-xs font-medium uppercase tracking-widest ">
                                <th className="px-4 py-3 border border-brand-border-light">S.No.</th>
                                <th className="px-4 py-3 border border-brand-border-light">Item</th>
                                <th className="px-4 py-3 border border-brand-border-light text-center">Category</th>
                                <th className="px-4 py-3 border border-brand-border-light text-center">Selling Price</th>
                                <th className="px-4 py-3 border border-brand-border-light text-center">Cost Price</th>
                                <th className="px-4 py-3 border border-brand-border-light text-center">Profit</th>
                                <th className="px-4 py-3 border border-brand-border-light text-center">Status</th>
                                <th className="px-4 py-3 border border-brand-border-light text-center">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((p, index) => {
                                const price = Number(p.price || 0);
                                const cost = Number(p.cost_price || 0);
                                const profit = price - cost;

                                return (
                                    <tr key={p.id} className="group transition-colors hover:bg-brand-surface-soft/70">
                                        <td className="px-4 py-3 w-10 max-w-full border border-brand-border-light text-sm font-medium text-brand-text-dark">
                                            {index + 1}
                                        </td>
                                        <td className="px-4 py-3 border border-brand-border-light">
                                            <div className="flex items-center gap-3">
                                                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md border border-brand-border-light bg-brand-surface-soft">
                                                    {p.image_url ? (
                                                        <img
                                                            src={p.image_url}
                                                            alt={p.name}
                                                            className="h-full w-full object-cover"
                                                        />
                                                    ) : (
                                                        <div className="grid h-full place-items-center text-xl">🍽️</div>
                                                    )}
                                                </div>

                                                <div className="min-w-0">
                                                    <p className="text-sm font-bold text-brand-text-dark">{p.name}</p>
                                                    <p className="mt-0.5 truncate text-[11px] font-medium text-brand-text-dark/80">{p.slug}</p>
                                                </div>
                                            </div>
                                        </td>

                                        <td className="px-4 py-3 border border-brand-border-light text-center">
                                            <span className="inline-flex rounded-full border border-brand-border-light bg-brand-surface-soft px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-brand-text-dark">{getCategoryName(p.category)}</span>
                                        </td>

                                        <td className="px-4 py-3 border border-brand-border-light text-center">
                                            <p className="text-sm font-bold text-brand-text-dark">₹{price.toFixed(2)}</p>
                                        </td>

                                        <td className="px-4 py-3 border border-brand-border-light text-center">
                                            <p className="text-sm font-bold text-brand-text-dark/80">₹{cost.toFixed(2)}</p>
                                        </td>

                                        <td className="px-5 py-3 border border-brand-border-light text-center">
                                            <div>
                                                <p className="text-sm font-bold text-brand-success">₹{profit.toFixed(2)}</p>
                                                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-text-dark/45">Per item</p>
                                            </div>
                                        </td>

                                        {/* STATUS */}
                                        <td className="px-4 py-3 border border-brand-border-light text-center">
                                            <span
                                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider 
                                                    ${p.is_active
                                                        ? "bg-brand-success/10 text-brand-success border border-brand-success/35"
                                                        : "bg-brand-danger/10 text-brand-danger border border-brand-danger/35"
                                                    }`
                                                }
                                            >
                                                <span
                                                    className={`h-1.5 w-1.5 rounded-full 
                                                        ${p.is_active
                                                            ? "bg-brand-success"
                                                            : "bg-brand-danger"
                                                        }`
                                                    }
                                                />
                                                {p.is_active ? "Active" : "Hidden"}
                                            </span>
                                        </td>

                                        <td className="px-4 py-3 border border-brand-border-light">
                                            <div className="flex justify-center gap-4">
                                                <button
                                                    type="button"
                                                    onClick={() => edit(p)}
                                                    aria-label={`Edit ${p.name}`}
                                                    className="cursor-pointer text-brand-text-dark/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-primary hover:text-brand-primary-dark"
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => remove(p.id)}
                                                    aria-label={`Delete ${p.name}`}
                                                    className="cursor-pointer text-brand-danger transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-danger/60 hover:bg-brand-danger/5"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* MODAL */}
            {open && (
                <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-sm">
                    <form
                        onSubmit={save}
                        className="relative max-h-[92vh] w-full max-w-xl overflow-auto rounded-2xl border border-brand-border-light bg-brand-surface p-6 sm:p-8"
                    >
                        <div className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-brand-primary to-transparent" />
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-text-dark/60">
                                    {editing ? "Update" : "Create"}
                                </p>
                                <h2 className="mt-1 text-2xl font-extrabold text-brand-text-dark">
                                    {editing ? "Edit Item" : "Add Item"}
                                </h2>
                            </div>
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                aria-label="Close"
                                className="grid h-9 w-9 place-items-center rounded-md border border-brand-border-light text-brand-text-dark/70 transition-colors hover:border-brand-danger/50 hover:text-brand-danger cursor-pointer"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Fields */}
                        <div className="mt-7 grid gap-4 sm:grid-cols-2">
                            <Input
                                label="Name"
                                value={form.name}
                                onChange={(v) =>
                                    setForm((current) => ({
                                        ...current,
                                        name: v,
                                    }))
                                }
                            />

                            <div>
                                <label className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-text-dark">
                                    category
                                    <span className="ml-1 text-red-500">*</span>
                                </label>

                                <select
                                    id="category"
                                    name="category"
                                    value={form.category}
                                    onChange={handleCategoryChange}
                                    required
                                    className="mt-2 rk-input text-sm text-brand-dark cursor-pointer"
                                >
                                    <option value="" disabled>Select category</option>
                                    {categories.filter((category) => category.is_active || category.slug === form.category)
                                        .map((category) => (
                                            <option key={category.id} value={category.slug} >
                                                {category.name}
                                                {!category.is_active ? " (Inactive)" : ""}
                                            </option>
                                        ))}

                                    <option value="__add_new_category__">
                                        + Add New Category
                                    </option>
                                </select>
                            </div>

                            <Input
                                label="Selling Price"
                                type="number"
                                min={0}
                                value={form.price}
                                onChange={(v) => setForm({ ...form, price: v })}
                            />
                            <Input
                                label="Cost Price"
                                type="number"
                                min={0}
                                value={form.cost_price}
                                onChange={(v) => setForm({ ...form, cost_price: v })}
                            />
                        </div>

                        {/* Description */}
                        <label className="mt-5 block">
                            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-text-dark">Description</span>
                            <textarea
                                value={form.description}
                                onChange={(e) =>
                                    setForm({
                                        ...form,
                                        description: e.target.value
                                    })
                                }
                                rows={3}
                                className="rk-input mt-2 resize-none text-sm"
                            />
                        </label>

                        <Input
                            label="Sort Order"
                            type="number"
                            value={form.sort_order}
                            onChange={(v) => setForm({ ...form, sort_order: v })}
                            required={false}
                            min={0}
                        />

                        {/* Image upload */}
                        <label className="mt-5 block">
                            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand-text-dark">Image</span>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setFile(e.target.files?.[0] || null)}
                                className="mt-2 w-full cursor-pointer rounded-md border border-dashed border-brand-border-light bg-brand-surface-soft p-3 text-sm text-brand-dark file:mr-3 file:rounded-md file:border-0 file:bg-brand-primary file:px-4 file:py-2 file:text-xs file:font-bold file:uppercase file:tracking-wider file:text-black file:cursor-pointer hover:border-brand-primary/60"
                            />
                            {file && (
                                <p className="mt-2 text-xs font-medium text-brand-text-dark">Selected: {file.name}</p>
                            )}
                        </label>

                        {/* Active toggle */}
                        <label className="mt-5 flex cursor-pointer items-center gap-3 rounded-md border border-brand-border-light bg-brand-surface-soft px-4 py-3 transition-colors hover:border-brand-primary/50">
                            <input
                                type="checkbox"
                                checked={form.is_active}
                                onChange={(e) =>
                                    setForm({ ...form, is_active: e.target.checked })
                                }
                                className="h-4 w-4 accent-brand-primary"
                            />
                            <div className="flex-1">
                                <p className="text-sm font-bold text-brand-text-dark">
                                    Active
                                </p>
                                <p className="text-xs text-brand-text-dark/80">
                                    Visible to customers on the website.
                                </p>
                            </div>
                        </label>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={saving}
                            className="rk-btn-primary mt-7 w-full py-3 text-sm font-semibold uppercase tracking-wider cursor-pointer"
                        >
                            {saving ? "Saving..." : "Save Item"}
                        </button>
                    </form>
                </div>
            )}

            {showCategoryModal && (
                <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md rounded-xl bg-white">
                        <div className="border-b border-slate-100 px-6 py-5">
                            <h3 className="text-lg font-semibold text-brand-dark">Add New Category</h3>
                            <p className="mt-1 text-sm text-brand-dark-light">
                                Create a category and use it immediately for this product.
                            </p>
                        </div>

                        <form onSubmit={handleCreateCategory} className="space-y-5 p-6">
                            <div className="space-y-2">
                                <label htmlFor="new-category-name" className="block text-[11px] tracking-widest text-brand-dark uppercase font-semibold">Category Name</label>
                                <input
                                    id="new-category-name"
                                    type="text"
                                    value={newCategoryName}
                                    onChange={(event) =>
                                        setNewCategoryName(event.target.value)
                                    }
                                    placeholder="e.g. Combos"
                                    maxLength={100}
                                    autoFocus
                                    className="rk-input text-sm text-black"
                                />
                            </div>

                            {categoryError && (
                                <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
                                    {categoryError}
                                </div>
                            )}

                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    disabled={categorySaving}
                                    onClick={() => {
                                        setShowCategoryModal(false);
                                        setNewCategoryName("");
                                        setCategoryError("");
                                    }}
                                    className="rounded-md border border-brand-border-light px-4 py-2 text-sm font-semibold text-brand-dark/70 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={categorySaving || !newCategoryName.trim()}
                                    className="rk-btn-primary text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {categorySaving ? "Adding..." : "Add Category"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

