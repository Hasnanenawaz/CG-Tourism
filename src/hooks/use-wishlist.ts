"use client";

import { useState, useEffect } from "react";

export function useWishlist() {
  const [wishlist, setWishlist] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("cg-wishlist");
      if (stored) setWishlist(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  const toggle = (id: string) => {
    setWishlist((prev) => {
      const next = prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id];
      localStorage.setItem("cg-wishlist", JSON.stringify(next));
      return next;
    });
  };

  const isInWishlist = (id: string) => wishlist.includes(id);

  return { wishlist, toggle, isInWishlist };
}
