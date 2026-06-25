"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { supabase } from "@/app/utils/supabase/client";
import { useUser } from "@/app/(main)/components/UserProvider";
import { Product, EditFormState } from "./components/types";
import { formatPrice, getProductImageUrl, ProductImagePlaceholder } from "./components/utils";
import ProductCard from "./components/ProductCard";
import EditProductModal from "./components/EditProductModal";
import AdminProductMenu from "./components/AdminProductMenu";

export default function ShopPage() {
  const { isAdmin, loading: userLoading } = useUser();

  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [pageError, setPageError] = useState("");

  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  const [editForm, setEditForm] = useState<EditFormState>({
    name: "",
    description: "",
    price: "",
    type: "",
    visible: "true",
  });

  async function fetchProducts() {
    setLoadingProducts(true);
    setPageError("");

    const { data, error } = await supabase
      .from("Products")
      .select(
        "product_id, name, description, price, type, is_out_of_stock, created_at, image_path, visible"
      )
      .eq("is_out_of_stock", false)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching products:", error);
      setPageError(error.message);
      setProducts([]);
    } else {
      setProducts(data ?? []);
    }

    setLoadingProducts(false);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function openEditModal(product: Product) {
    setEditingProductId(product.product_id);
    setMenuOpenId(null);
    setPageError("");

    setEditForm({
      name: product.name ?? "",
      description: product.description ?? "",
      price: String(product.price ?? ""),
      type: product.type ?? "",
      visible: product.visible === false ? "false" : "true",
    });
  }

  function closeEditModal() {
    setEditingProductId(null);
    setEditForm({
      name: "",
      description: "",
      price: "",
      type: "",
      visible: "true",
    });
  }

  function toggleMenu(productId: string) {
    setMenuOpenId((prev) => (prev === productId ? null : productId));
  }

  async function saveProductChanges() {
    if (!editingProductId) return;

    const trimmedName = editForm.name.trim();
    const trimmedDescription = editForm.description.trim();
    const trimmedType = editForm.type.trim();
    const parsedPrice = Number(editForm.price);

    if (!trimmedName) {
      setPageError("Product name cannot be empty.");
      return;
    }

    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      setPageError("Price must be a valid number.");
      return;
    }

    setSavingId(editingProductId);
    setPageError("");

    const { data, error } = await supabase
      .from("Products")
      .update({
        name: trimmedName,
        description: trimmedDescription || null,
        price: parsedPrice,
        type: trimmedType || null,
        visible: editForm.visible === "true",
      })
      .eq("product_id", editingProductId)
      .select(
        "product_id, name, description, price, type, is_out_of_stock, created_at, image_path, visible"
      )
      .single();

    if (error) {
      console.error("Error updating product:", error);
      setPageError(error.message);
      setSavingId(null);
      return;
    }

    setProducts((prev) =>
      prev.map((product) => (product.product_id === editingProductId ? data : product))
    );

    setSavingId(null);
    closeEditModal();
  }

  const visibleProducts = useMemo(
    () => products.filter((product) => product.visible === true),
    [products]
  );

  const hiddenProducts = useMemo(
    () => products.filter((product) => product.visible === false),
    [products]
  );

  const featuredProduct = useMemo(() => visibleProducts[2] ?? null, [visibleProducts]);
  const checkThisOut = useMemo(() => visibleProducts, [visibleProducts]);

  return (
    <main
      className="min-h-screen bg-[#efefef]"
      onClick={() => {
        if (menuOpenId) setMenuOpenId(null);
      }}
    >
      <section className="mx-auto max-w-[1280px] px-8 pt-40 pb-10 md:px-12 lg:px-16">
        <div className="flex justify-center">
          <div className="relative w-full max-w-[1200px]">
            <h1 className="absolute left-[20px] top-[20px] text-5xl md:text-[60px] font-extrabold leading-none text-black">
              <span className="text-[#F15A24]" style={{ WebkitTextStroke: "2px black" }}>
                &#123;
              </span>
              Shop
              <span className="text-[#F15A24]" style={{ WebkitTextStroke: "2px black" }}>
                &#125;
              </span>
            </h1>

            <Image src="/shop.svg" alt="Shop hero" width={1200} height={800} className="block h-auto w-full" priority />

            <div className="absolute bottom-[5px] right-[8px] flex gap-5">
              <span className="h-[76px] w-[76px] rounded-full border-[4px] border-black bg-[#F4B400]" />
              <span className="h-[76px] w-[76px] rounded-full border-[4px] border-black bg-[#F4B400]" />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 flex flex-col md:flex-row w-full max-w-[1200px] items-center md:items-start justify-between gap-10 md:gap-0">
          <div className="ml-[10px] max-w-[430px] lg:max-w-[500px] text-center md:text-left">
            <h2 className="text-4xl md:text-[54px] font-extrabold leading-[1.02] text-black">
              <span className="block">Gear Up Like a</span>
              <span className="block">
                <span className="text-[#4285F4]">G</span>
                <span className="text-[#EA4335]">o</span>
                <span className="text-[#FBBC05]">o</span>
                <span className="text-[#4285F4]">g</span>
                <span className="text-[#34A853]">l</span>
                <span className="text-[#EA4335]">e</span>
                <span className="text-[#4285F4]">r</span>
              </span>
            </h2>

            <p className="mt-6 text-base md:text-[18px] lg:text-[22px] leading-[1.35] text-black">
              Show off your developer spirit with official Google Dev merch. High-quality, comfy,
              and made for coders like you.
            </p>
          </div>

          <div className="w-[300px]">
            <svg
              viewBox="0 0 515 684"
              className="h-auto w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <mask id="shop-box-mask" fill="white">
                <path d="M465 0C492.614 0 515 22.3858 515 50V634C515 661.614 492.614 684 465 684H308C280.386 684 258 661.614 258 634V605.385C258 577.771 235.614 555.385 208 555.385H50C22.3858 555.385 0 532.999 0 505.385V50C0 22.3858 22.3858 0 50 0H465Z" />
              </mask>
              <path
                d="M465 0C492.614 0 515 22.3858 515 50V634C515 661.614 492.614 684 465 684H308C280.386 684 258 661.614 258 634V605.385C258 577.771 235.614 555.385 208 555.385H50C22.3858 555.385 0 532.999 0 505.385V50C0 22.3858 22.3858 0 50 0H465Z"
                fill="#D9D9D9"
              />
              <path
                d="M515 50H511V634H515H519V50H515ZM465 684V680H308V684V688H465V684ZM258 634H262V605.385H258H254V634H258ZM208 555.385V551.385H50V555.385V559.385H208V555.385ZM0 505.385H4V50H0H-4V505.385H0ZM50 0V4H465V0V-4H50V0ZM0 50H4C4 24.5949 24.5949 4 50 4V0V-4C20.1766 -4 -4 20.1766 -4 50H0ZM50 555.385V551.385C24.5949 551.385 4 530.79 4 505.385H0H-4C-4 535.208 20.1766 559.385 50 559.385V555.385ZM258 605.385H262C262 575.561 237.823 551.385 208 551.385V555.385V559.385C233.405 559.385 254 579.98 254 605.385H258ZM308 684V680C282.595 680 262 659.405 262 634H258H254C254 663.823 278.177 688 308 688V684ZM515 634H511C511 659.405 490.405 680 465 680V684V688C494.823 688 519 663.823 519 634H515ZM515 50H519C519 20.1766 494.823 -4 465 -4V0V4C490.405 4 511 24.5949 511 50H515Z"
                fill="black"
                mask="url(#shop-box-mask)"
              />
            </svg>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-8 pb-16 md:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-[1200px]">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-3xl md:text-[38px] font-extrabold text-black">Our Products</h2>

            {!userLoading && isAdmin && (
              <span className="rounded-full border border-black bg-[#F4B400] px-3 py-1 text-xs font-bold text-black">
                Admin Mode
              </span>
            )}
          </div>

          {pageError && (
            <p className="mb-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-600">
              {pageError}
            </p>
          )}

          {loadingProducts && (
            <p className="mb-8 text-[16px] text-gray-600">Loading products...</p>
          )}

          {featuredProduct && (
            <div
              className="mb-16 flex flex-col md:flex-row items-center justify-between rounded-2xl border-[3px] border-black bg-white px-6 md:px-8 py-8 md:py-10 gap-6 md:gap-0"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-[200px] w-[200px] flex-shrink-0 overflow-hidden rounded-lg relative">
                {getProductImageUrl(featuredProduct.image_path) ? (
                  <Image
                    src={getProductImageUrl(featuredProduct.image_path)!}
                    alt={featuredProduct.name}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <ProductImagePlaceholder />
                )}
              </div>

              <div className="flex max-w-full md:max-w-[340px] flex-col items-center md:items-end text-center md:text-right">
                <div className="mb-2 flex items-center gap-2">
                  {featuredProduct.type && (
                    <span className="inline-block rounded-full border border-[#716F6F] bg-white px-2.5 py-1 text-[10px] font-bold uppercase leading-none text-[#716F6F]">
                      {featuredProduct.type}
                    </span>
                  )}

                  <AdminProductMenu 
                    product={featuredProduct} 
                    isAdmin={isAdmin}
                    menuOpenId={menuOpenId}
                    toggleMenu={toggleMenu}
                    openEditModal={openEditModal}
                  />
                </div>

                <h3 className="text-[35px] font-extrabold leading-tight text-black">
                  {featuredProduct.name}
                </h3>

                <p className="mt-2 text-[13px] leading-[1.4] text-gray-500">
                  {featuredProduct.description || "No description available."}
                </p>

                <p className="mt-3 text-[18px] font-bold text-black">
                  {formatPrice(featuredProduct.price)}
                </p>

                <button className="mt-5 rounded-full bg-[#4285F4] px-7 py-2.5 text-[14px] font-bold text-white transition-colors hover:bg-[#3367d6]">
                  Shop Now!
                </button>
              </div>
            </div>
          )}

          <h2 className="mb-6 text-3xl md:text-[38px] font-extrabold text-black">Check This Out!</h2>

          {checkThisOut.length > 0 ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              {checkThisOut.map((product) => (
                <ProductCard 
                  key={product.product_id} 
                  product={product} 
                  isAdmin={isAdmin}
                  menuOpenId={menuOpenId}
                  toggleMenu={toggleMenu}
                  openEditModal={openEditModal}
                />
              ))}
            </div>
          ) : (
            <p className="text-[16px] text-gray-600">No visible items right now.</p>
          )}

          {isAdmin && (
            <>
              <h2 className="mb-6 mt-14 text-[38px] font-extrabold text-black">Hidden Items</h2>

              {hiddenProducts.length > 0 ? (
                <div
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                >
                  {hiddenProducts.map((product) => (
                    <ProductCard 
                      key={product.product_id} 
                      product={product} 
                      dimmed 
                      isAdmin={isAdmin}
                      menuOpenId={menuOpenId}
                      toggleMenu={toggleMenu}
                      openEditModal={openEditModal}
                    />
                  ))}
                </div>
              ) : (
                <p className="text-[16px] text-gray-600">No hidden items.</p>
              )}
            </>
          )}

          {!loadingProducts && products.length === 0 && (
            <p className="text-[16px] text-gray-600">No products available right now.</p>
          )}
        </div>
      </section>

      <EditProductModal 
        editingProductId={editingProductId}
        closeEditModal={closeEditModal}
        editForm={editForm}
        setEditForm={setEditForm}
        saveProductChanges={saveProductChanges}
        savingId={savingId}
      />
    </main>
  );
}