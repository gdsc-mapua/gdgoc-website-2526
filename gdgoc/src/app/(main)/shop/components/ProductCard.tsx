import React from "react";
import Image from "next/image";
import { Product } from "./types";
import { ProductImagePlaceholder, formatPrice, getProductImageUrl } from "./utils";
import AdminProductMenu from "./AdminProductMenu";

interface ProductCardProps {
  product: Product;
  dimmed?: boolean;
  isAdmin: boolean;
  menuOpenId: string | null;
  toggleMenu: (productId: string) => void;
  openEditModal: (product: Product) => void;
}

export default function ProductCard({ product, dimmed = false, isAdmin, menuOpenId, toggleMenu, openEditModal }: ProductCardProps) {
  const imageUrl = getProductImageUrl(product.image_path);

  return (
    <div
      className={`overflow-hidden rounded-xl border-[2.5px] border-black bg-white ${
        dimmed ? "opacity-90" : ""
      }`}
    >
      <div className="h-[140px] w-full overflow-hidden relative">
        {imageUrl ? (
          <Image src={imageUrl} alt={product.name} fill className="object-cover" />
        ) : (
          <ProductImagePlaceholder />
        )}
      </div>

      <div className="px-3 py-3">
        <div className="mb-2 flex items-start justify-between gap-3">
          <p className="min-w-0 flex-1 text-[20px] font-bold text-black">{product.name}</p>

          <div className="flex shrink-0 items-center gap-2">
            {product.type && (
              <span className="rounded-full border border-[#716F6F] bg-white px-2.5 py-1 text-[10px] font-bold uppercase leading-none text-[#716F6F]">
                {product.type}
              </span>
            )}

            <AdminProductMenu 
              product={product} 
              isAdmin={isAdmin}
              menuOpenId={menuOpenId}
              toggleMenu={toggleMenu}
              openEditModal={openEditModal}
            />
          </div>
        </div>

        <p className="text-[13px] lg:text-[16px] leading-[1.4] text-gray-500">
          {product.description || "No description available."}
        </p>

        <p className="mt-1 text-[15px] font-extrabold text-blue-600">
          {formatPrice(product.price)}
        </p>
      </div>
    </div>
  );
}
