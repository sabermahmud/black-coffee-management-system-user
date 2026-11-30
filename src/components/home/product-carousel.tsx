
"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Package,
  ShoppingBag,
  ShoppingCart,
} from "lucide-react";
import { Button } from "@base-ui/react";

export interface Product {
  _id: string;
  productName: string;
  category: string;
  imageUrl?: string;
  imagePublicId?: string;
  boxPrice?: number | string;
  piecePrice?: number | string;
  packageQuantity?: number | string;
  pieceQuantity?: number | string;
  unit?: string;
  supplierName?: string;
  supplierPhone?: string;
  invoiceNumber?: string;
  purchaseDate?: string;
}

interface ProductCarouselProps {
  products: Product[];
}

const categoryNames: Record<string, string> = {
  coffee: "Coffee & Beans",
  beverages: "Beverages",
  dairy: "Dairy Products",
  bakery: "Bakery & Snacks",
  sweets: "Sweets",
  packaging: "Packaging Materials",
  cups: "Cups & Accessories",
  others: "Others",
};

function formatPrice(price?: number | string) {
  const value = Number(price);
  return Number.isFinite(value) ? value.toFixed(2) : "0.00";
}

function ProductCard({ product }: { product: Product }) {
  const packageQuantity = Number(product.packageQuantity) || 0;
  const pieceQuantity = Number(product.pieceQuantity) || 0;
  const totalPieces = packageQuantity * pieceQuantity;

  return (
    <article className="group w-[260px] shrink-0 snap-start overflow-hidden rounded-xl border border-[#E7E2DC] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[280px]">
      <Link href={`/products/${product._id}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F5F1]">
          {product.imageUrl ? (
            <Image
              src={product.imageUrl}
              alt={product.productName}
              fill
              unoptimized
              sizes="280px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <ShoppingBag className="h-12 w-12 text-[#B8ADA3]" />
            </div>
          )}
        </div>
      </Link>

      <div className="space-y-3 p-4">
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-wide text-[#79543A]">
            {categoryNames[product.category?.toLowerCase()] ||
              product.category ||
              "Other"}
          </p>

          <Link
            href={`/products/${product._id}`}
            className="line-clamp-1 font-semibold text-[#111111] hover:text-[#79543A]"
          >
            {product.productName}
          </Link>
        </div>

        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="text-[#77736E]">Box Price</span>
          <span className="font-semibold text-[#111111]">
            {formatPrice(product.boxPrice)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 text-sm">
          <span className="text-[#77736E]">Piece Price</span>
          <span className="font-semibold text-[#111111]">
            {formatPrice(product.piecePrice)}
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-[#E7E2DC] pt-3 text-xs">
          <span className="flex items-center gap-1 text-[#77736E]">
            <Package className="h-4 w-4" />
            Stock
          </span>

          <span className="font-medium text-[#79543A]">
            {packageQuantity} {product.unit || "Packages"}
          </span>
        </div>

        <p className="text-xs text-[#77736E]">
          Total pieces: {totalPieces}
        </p>
      </div>

      <div className="px-4 pb-4">
        <Button
          type="button"
          className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#79543A] font-semibold text-white transition-all duration-200 hover:bg-[#5F402D] active:scale-[0.98]"
        >
          <ShoppingCart size={17} />
          Add To Order List
        </Button>
      </div>
    </article>
  );
}

export default function ProductCarousel({
  products,
}: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const element = scrollRef.current;

    if (!element) return;

    setCanScrollLeft(element.scrollLeft > 2);

    setCanScrollRight(
      element.scrollLeft + element.clientWidth <
        element.scrollWidth - 2
    );
  }, []);

  const scroll = (direction: "left" | "right") => {
    const element = scrollRef.current;

    if (!element) return;

    const firstCard = element.querySelector<HTMLElement>("article");
    const cardWidth = firstCard?.offsetWidth ?? 280;

    const distance = cardWidth + 16;

    element.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const element = scrollRef.current;

    if (!element) return;

    updateScrollButtons();

    element.addEventListener("scroll", updateScrollButtons, {
      passive: true,
    });

    const resizeObserver = new ResizeObserver(updateScrollButtons);

    resizeObserver.observe(element);

    return () => {
      element.removeEventListener("scroll", updateScrollButtons);
      resizeObserver.disconnect();
    };
  }, [products, updateScrollButtons]);

  if (!products.length) {
    return (
      <div className="rounded-xl border border-dashed border-[#E7E2DC] bg-white px-6 py-10 text-center">
        <ShoppingBag className="mx-auto mb-3 h-8 w-8 text-[#B8ADA3]" />
        <p className="text-sm text-[#77736E]">
          No products available in this category.
        </p>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Navigation */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-[#77736E]">
          {products.length} products
        </p>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll("left")}
            disabled={!canScrollLeft}
            aria-label="Scroll products left"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E2DC] bg-white text-[#79543A] shadow-sm transition-all duration-200 hover:border-[#79543A] hover:bg-[#79543A] hover:text-white hover:shadow-md disabled:pointer-events-none disabled:opacity-30"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            onClick={() => scroll("right")}
            disabled={!canScrollRight}
            aria-label="Scroll products right"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E7E2DC] bg-white text-[#79543A] shadow-sm transition-all duration-200 hover:border-[#79543A] hover:bg-[#79543A] hover:text-white hover:shadow-md disabled:pointer-events-none disabled:opacity-30"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative">
        {/* Left gradient */}
        <div
          className={`pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-8 bg-gradient-to-r from-[#F7F5F1] to-transparent transition-opacity duration-300 ${
            canScrollLeft ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        {/* Right gradient */}
        <div
          className={`pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-8 bg-linear-to-l from-[#F7F5F1] to-transparent transition-opacity duration-300 ${
            canScrollRight ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </div>
  );
}
