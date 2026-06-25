import React from "react";
import { Product } from "./types";

interface AdminProductMenuProps {
  product: Product;
  isAdmin: boolean;
  menuOpenId: string | null;
  toggleMenu: (productId: string) => void;
  openEditModal: (product: Product) => void;
}

export default function AdminProductMenu({ product, isAdmin, menuOpenId, toggleMenu, openEditModal }: AdminProductMenuProps) {
  if (!isAdmin) return null;

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Open product actions"
        onClick={(e) => {
          e.stopPropagation();
          toggleMenu(product.product_id);
        }}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-black bg-white text-xl font-bold leading-none text-black hover:bg-gray-100"
      >
        &#8942;
      </button>

      {menuOpenId === product.product_id && (
        <div className="absolute right-0 top-11 z-20 min-w-[150px] rounded-xl border-2 border-black bg-white p-1 shadow-lg">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openEditModal(product);
            }}
            className="w-full rounded-lg px-3 py-2 text-left text-sm font-bold text-black hover:bg-gray-100"
          >
            Edit product
          </button>
        </div>
      )}
    </div>
  );
}
