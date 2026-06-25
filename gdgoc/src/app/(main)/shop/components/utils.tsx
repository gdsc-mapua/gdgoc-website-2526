import { supabase } from "@/app/utils/supabase/client";
import React from "react";

export const ProductImagePlaceholder = () => (
  <div className="flex h-full w-full items-center justify-center rounded bg-[#1a1a1a]">
    <svg viewBox="0 0 60 60" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="30" cy="30" r="14" stroke="#4285F4" strokeWidth="3" fill="none" />
      <path d="M30 16 L30 44" stroke="#EA4335" strokeWidth="2.5" />
      <path d="M16 30 L44 30" stroke="#FBBC05" strokeWidth="2.5" />
      <circle cx="30" cy="30" r="4" fill="#34A853" />
    </svg>
  </div>
);

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(price);
}

export function getProductImageUrl(imagePath?: string | null) {
  if (!imagePath) return null;

  const cleanPath = imagePath.replace(/^\/+/, "");
  const { data } = supabase.storage.from("Shop Photos").getPublicUrl(cleanPath);
  return data.publicUrl;
}
