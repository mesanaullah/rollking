import React from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Link, useLocation } from "react-router-dom";
import {
    ArrowRight,
    Bike,
    Check,
    CheckCircle2,
    Clock3,
    Download,
    FileText,
    Home,
    MapPin,
    Search,
    Share2,
    ShieldCheck,
    User,
} from "lucide-react";

const Summary = ({ label, value, green, big }) => (
    <div className="flex justify-between gap-3">
        <span className={big ? "font-bold text-black text-base" : "text-brand-dark font-medium"}>{label}</span>
        <span className={`${green ? "text-brand-success text-sm" : ""} ${big ? "text-2xl font-extrabold text-brand-danger" : "font-bold text-black"}`}>
            {value}
        </span>
    </div>
);

const OrderSuccess = () => {
    const { state } = useLocation();
    const order = state?.order;

    if (!order) {
        return (
            <main className="bg-brand-surface-soft">
                <div className="rk-container py-20 text-center">
                    <CheckCircle2 size={60} className="mx-auto text-brand-success" />
                    <h1 className="mt-5 text-3xl font-black text-brand-text-dark">
                        Order information not found
                    </h1>
                    <p className="mt-2 text-brand-text-dark/60">
                        Track your order using your Order ID and phone number.
                    </p>
                    <Link to="/track-order" className="rk-btn-primary mt-6 gap-2">
                        Track Order <ArrowRight size={18} />
                    </Link>
                </div>
            </main>
        );
    }

    const items = order.items || [];

    const downloadOrderPDF = () => {
        const doc = new jsPDF();

        const orderId = order.order_id || order.orderId || "N/A";
        const customerName = order.customer_name || order.customer?.fullName || "N/A";
        const phone = order.phone || order.customer?.phone || "N/A";
        const locality = order.locality || order.customer?.locality || "";
        const address = order.address || order.customer?.address || "N/A";

        const subtotal = Number(order.subtotal || order.itemsTotal || 0);
        const deliveryCharge = Number(order.delivery_charge ?? order.deliveryCharge ?? 0);
        const discount = Number(order.discount || 0);

        const total = Number(order.total || order.totalAmount || 0);
        const paymentMethod = order.payment_method || "COD";

        // Header
        doc.setFontSize(22);
        doc.setFont("helvetica", "bold");
        doc.text("ROLL KING", 14, 20);

        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.text("Order Receipt", 14, 27);

        // Order ID / Date
        doc.setFontSize(10);
        doc.text(`Order ID: ${orderId}`, 196, 20, {
            align: "right",
        });

        doc.text(`Date: ${order.placed_at
            ? new Date(order.placed_at).toLocaleString("en-IN")
            : new Date().toLocaleString("en-IN")}`,
            196, 27, { align: "right" });

        // Divider
        doc.setDrawColor(220, 220, 220);
        doc.line(14, 33, 196, 33);

        // Customer Details
        doc.setFontSize(13);
        doc.setFont("helvetica", "bold");
        doc.text("Customer Details", 14, 43);

        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");

        doc.text(`Name: ${customerName}`, 14, 51);
        doc.text(`Phone: ${phone}`, 14, 58);

        const addressLines = doc.splitTextToSize(`Address: ${locality ? `${locality}, ` : ""}${address}`, 175);
        doc.text(addressLines, 14, 65);
        const customerSectionBottom = 65 + addressLines.length * 5;

        // Items
        const itemsStartY = customerSectionBottom + 10;

        doc.setFontSize(13);
        doc.setFont("helvetica", "bold");
        doc.text("Items", 14, itemsStartY);

        const tableRows = items.map((item) => {
            const name = item.product_name || item.name || "Item";
            const quantity = Number(item.quantity || 0);
            const unitPrice = Number(item.price || item.unit_price || 0);
            const lineTotal = Number(item.line_total ?? unitPrice * quantity);

            return [
                name,
                quantity,
                `Rs.${unitPrice.toFixed(2)}`,
                `Rs.${lineTotal.toFixed(2)}`,
            ];
        });

        autoTable(doc, {
            startY: itemsStartY + 5,
            head: [["Item", "Qty", "Price", "Amount"]],
            body: tableRows,
            theme: "grid",
            styles: {
                fontSize: 10,
                cellPadding: 4,
            },
            headStyles: {
                fontStyle: "bold",
                textColor: [255, 255, 255],
                fillColor: [0, 0, 0],
            },
            columnStyles: {
                0: { cellWidth: 90 },
                1: { cellWidth: 20, halign: "center" },
                2: { cellWidth: 35, halign: "right" },
                3: { cellWidth: 37, halign: "right" },
            },
        });

        // Order Summary
        const summaryY = doc.lastAutoTable.finalY + 12;

        doc.setFontSize(13);
        doc.setFont("helvetica", "bold");
        doc.text("Order Summary", 14, summaryY);

        autoTable(doc, {
            startY: summaryY + 5,
            body: [
                ["Items Total", `Rs.${subtotal.toFixed(2)}`],
                ["Delivery Charge", `Rs.${deliveryCharge.toFixed(2)}`],
                ...(discount > 0 ? [["Discount", `- Rs.${discount.toFixed(2)}`]] : []),
                [`Total Paid (${paymentMethod})`, `Rs.${total.toFixed(2)}`,],
            ],
            theme: "plain",
            styles: {
                fontSize: 10,
                cellPadding: 3,
            },
            columnStyles: {
                0: {
                    cellWidth: 130,
                    fontStyle: "bold",
                },
                1: {
                    cellWidth: 52,
                    halign: "right",
                    fontStyle: "bold",
                },
            },
            didParseCell: (data) => {
                if (data.row.index === data.table.body.length - 1) {
                    data.cell.styles.fontSize = 12;
                    data.cell.styles.fontStyle = "bold";
                }
            },
        });

        // Footer
        const footerY = doc.lastAutoTable.finalY + 15;

        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");
        doc.text("Thank you for choosing Roll King!", 105, footerY, { align: "center" });

        doc.setFontSize(8);
        doc.text(`Order ID: ${orderId}`, 105, footerY + 6, { align: "center" });

        // Download
        doc.save(`Roll-King-Order-${orderId}.pdf`);
    };

    return (
        <main className="bg-brand-surface-soft">
            <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 ">
                <div className="rounded-xl border border-brand-border-light bg-white p-6 text-center sm:p-8">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-success sm:h-24 sm:w-24">
                        <Check size={52} className="text-white" />
                    </div>

                    <h1 className="mt-5 text-3xl font-black text-brand-success sm:text-5xl">Your Order Placed!</h1>
                    <p className="mt-2 text-lg font-medium text-brand-text-dark">Thank you for choosing Roll King.</p>
                    <p className="text-sm text-brand-text-dark/70">We are preparing your delicious food.</p>

                    <div className="mx-auto mt-6 grid max-w-2xl overflow-hidden rounded-xl bg-brand-success/5 sm:grid-cols-2">
                        <div className="p-4 text-left">
                            <small className="text-brand-text-dark text-sm">Order ID</small>
                            <p className="text-brand-dark font-medium">{order.order_id || order.orderId}</p>
                        </div>

                        <div className="border-t border-brand-success/10 p-4 text-left sm:border-l sm:border-t-0">
                            <small className="text-brand-text-dark text-sm">Order Time</small>
                            <p className="text-brand-dark font-medium">
                                {order.placed_at ? new Date(order.placed_at).toLocaleString("en-IN") : "Just now"}
                            </p>
                        </div>
                    </div>

                    <div className="mt-5 flex flex-col justify-center gap-2 sm:flex-row">
                        <Link
                            to="/track-order"
                            className="rk-btn-primary gap-2 font-semibold text-sm">
                            Track Your Order <ArrowRight size={18} />
                        </Link>

                        <button
                            type="button"
                            onClick={downloadOrderPDF}
                            className="rounded-md border border-brand-border-light px-4 py-2 font-semibold text-sm text-brand-dark cursor-pointer"
                        >
                            <Download size={16} className="mr-1 inline" />
                            Download
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                navigator.share?.({
                                    title: "Roll King Order",
                                    text: `Order ${order.order_id || order.orderId} placed successfully.`,
                                })
                            }
                            className="rounded-md border border-brand-border-light px-4 py-2 font-semibold text-sm text-brand-dark cursor-pointer"
                        >
                            <Share2 size={16} className="mr-1 inline" />
                            Share
                        </button>
                    </div>
                </div>
            </section>

            {/* Order summary + Delivery details */}
            <section className="pb-10">
                <div className="rk-container grid gap-5 lg:grid-cols-2">
                    <section className="rounded-xl border border-brand-border-light bg-white p-5 sm:p-6">
                        <h2 className="flex items-center gap-2 border-b border-brand-border-light pb-4 text-xl font-bold text-brand-text-dark">
                            <FileText size={24} /> Order Summary
                        </h2>

                        <div className="divide-y divide-gray-200">
                            {items.map((item) => (
                                <div
                                    key={item.product_id || item.id}
                                    className="flex gap-3 py-3"
                                >
                                    <img
                                        src={item.image_url || item.image || "/placeholder-food.jpg"}
                                        alt={item.product_name || item.name}
                                        className="h-14 w-14 rounded-lg object-cover"
                                    />
                                    <div className="flex-1">
                                        <p className="text-sm text-black font-bold">{item.product_name || item.name} </p>
                                        <p className="mt-1 text-sm text-brand-text-dark"> Qty: {item.quantity}</p>
                                    </div>
                                    <p className="text-base text-brand-danger font-bold">₹ {Number(item.line_total ?? item.price * item.quantity).toFixed(0)}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-3 space-y-2 border-t border-brand-border-light pt-4 text-sm">
                            <Summary
                                label="Items Total"
                                value={`₹${Number(order.subtotal || order.itemsTotal || 0).toFixed(2)}`}
                            />
                            <Summary
                                label="Delivery Charge"
                                value={`₹${Number(order.delivery_charge ?? order.deliveryCharge ?? 0).toFixed(2)}`}
                            />
                            {/* <Summary
                                label="Discount"
                                value={`- ₹${Number(order.discount || 0).toFixed(2)}`}
                                green
                            /> */}
                            <Summary
                                label={`Total Paid (${order.payment_method || "COD"})`}
                                value={`₹${Number(order.total || order.totalAmount || 0).toFixed(2)}`}
                                big
                            />
                        </div>
                    </section>

                    {/* Delivery Details */}
                    <section className="rounded-xl border border-brand-border-light bg-white p-5 sm:p-6">
                        <h2 className="flex items-center gap-2 border-b border-brand-border-light pb-4 text-xl font-bold text-brand-text-dark">
                            <MapPin size={24} /> Delivery Details
                        </h2>

                        <div className="mt-5 space-y-4 text-sm">
                            <p className="flex gap-3 text-brand-dark text-sm">
                                <User size={20} />{order.customer_name || order.customer?.fullName}
                            </p>
                            <p className="flex gap-3 text-brand-dark text-sm">
                                <span><MapPin size={20} /></span>
                                {order.locality || order.customer?.locality}
                            </p>
                            <p className="flex gap-3 text-brand-dark text-sm">
                                <Home size={20} /> {order.address || order.customer?.address}
                            </p>
                            <p className="flex gap-3 text-brand-dark text-sm">
                                <Bike size={20} /> {order.delivery_type === "pickup" ? "Self Pickup" : "Home Delivery"}
                            </p>
                            <p className="flex gap-3 text-brand-dark text-sm">
                                <Clock3 size={20} />Estimated Delivery:{" "}
                                <p className="text-brand-success text-sm font-bold">30-45 Minutes</p>
                            </p>
                        </div>

                        <Link
                            to="/track-order"
                            className="mt-6 flex items-center justify-center gap-2 text-brand-dark text-sm rounded-md bg-brand-primary hover:bg-brand-primary-hover px-5 py-2.5 font-bold cursor-pointer"
                        >
                            Track Your Order <Search size={18} />
                        </Link>
                    </section>
                </div>
            </section>
        </main>
    );
};

export default OrderSuccess;