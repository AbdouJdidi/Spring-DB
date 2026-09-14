"use client";

import React, { useState } from "react";
import { Minus, Plus, X, MessageCircle } from "lucide-react";
import { useCart } from "@/components/CartContext";

const DISPLAY_FONT = "'Space Grotesk', 'Segoe UI', sans-serif";
const PLACEHOLDER_IMAGE = "/hero-product.png";

// Same number used on the contact page — replace with the real one there too.
const WHATSAPP_NUMBER = "21653158628";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart } = useCart();
  const [form, setForm] = useState({ name: "", phone: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleConfirm = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: form.name,
          customerPhone: form.phone,
          items: items.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
          })),
        }),
      });

      if (!res.ok) throw new Error("Order failed");

      // Build the pre-filled WhatsApp message and let the customer send it themselves
      const lines = items.map((i) => `- ${i.name} x${i.quantity}`).join("\n");
      const message = `New order request:\n${lines}\n\nName: ${form.name}\nPhone: ${form.phone}`;
      const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        message
      )}`;

      clearCart();
      setStatus("done");
      window.open(waLink, "_blank");
    } catch (err) {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center">
        <h1
          className="text-2xl font-semibold text-slate-900"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          Order received
        </h1>
        <p className="mt-3 text-slate-600">
          We've saved your request. A WhatsApp message should have opened for
          you to send — if it didn't, message us directly to confirm.
        </p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-6 py-24 text-center">
        <p className="text-slate-500">Your cart is empty.</p>
        <a
          href="/products"
          className="inline-block mt-4 text-blue-700 font-medium hover:text-blue-900"
        >
          Browse the catalog →
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 pt-12 pb-24">
      <h1
        className="text-3xl font-semibold text-slate-900 mb-8"
        style={{ fontFamily: DISPLAY_FONT }}
      >
        Your cart
      </h1>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.productId}
            className="flex items-center gap-4 rounded-xl border border-slate-200 p-4"
          >
            <img
              src={item.imageUrl || PLACEHOLDER_IMAGE}
              alt={item.name}
              className="w-16 h-16 object-contain shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p
                className="font-medium text-slate-900"
                style={{ fontFamily: DISPLAY_FONT }}
              >
                {item.name}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-6 text-center text-sm">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                className="w-7 h-7 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              onClick={() => removeItem(item.productId)}
              className="text-slate-300 hover:text-red-500 shrink-0"
              aria-label="Remove"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/50 px-4 py-3 text-sm text-slate-600">
        Pricing isn't listed on the site — once you confirm below, we'll
        reach out to discuss pricing and finalize your order.
      </div>

      <form
        onSubmit={handleConfirm}
        className="mt-10 border-t border-slate-100 pt-8 space-y-4"
      >
        <h2
          className="text-lg font-semibold text-slate-900"
          style={{ fontFamily: DISPLAY_FONT }}
        >
          Confirm your order
        </h2>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            Name
          </label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">
            WhatsApp number
          </label>
          <input
            type="tel"
            name="phone"
            required
            placeholder="+1 555 000 0000"
            value={form.phone}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400"
          />
        </div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-medium shadow-sm shadow-blue-200 hover:from-blue-700 hover:to-blue-600 transition-colors disabled:opacity-60"
        >
          <MessageCircle className="w-4 h-4" />
          {status === "sending" ? "Sending..." : "Confirm order via WhatsApp"}
        </button>
        {status === "error" && (
          <p className="text-sm text-red-600">
            Something went wrong — please try again.
          </p>
        )}
      </form>
    </div>
  );
}