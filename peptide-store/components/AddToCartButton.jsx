"use client";

import React, { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import { useCart } from "./CartContext";

export default function AddToCartButton({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  const handleClick = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <button
      onClick={handleClick}
      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 text-white font-medium shadow-sm shadow-blue-200 hover:from-blue-700 hover:to-blue-600 transition-colors"
    >
      {added ? (
        <>
          <Check className="w-4 h-4" />
          Added to cart
        </>
      ) : (
        <>
          <ShoppingCart className="w-4 h-4" />
          Add to cart
        </>
      )}
    </button>
  );
}