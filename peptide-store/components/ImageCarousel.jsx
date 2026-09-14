"use client";

import React, { useState, useEffect } from "react";

const PLACEHOLDER_IMAGE = "/hero-product.png";
const ROTATE_MS = 3000;

export default function ImageCarousel({ images = [], alt = "" }) {
  const list = images.length > 0 ? images : [PLACEHOLDER_IMAGE];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (list.length <= 1) return; // nothing to rotate
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % list.length);
    }, ROTATE_MS);
    return () => clearInterval(timer);
  }, [list.length]);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {list.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={alt}
          className="absolute max-h-full max-w-full object-contain drop-shadow-xl transition-opacity duration-700"
          style={{ opacity: i === index ? 1 : 0 }}
        />
      ))}

      {list.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
          {list.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Show image ${i + 1}`}
              className={`w-1.5 h-1.5 rounded-full transition-colors ${
                i === index ? "bg-blue-600" : "bg-slate-300"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}