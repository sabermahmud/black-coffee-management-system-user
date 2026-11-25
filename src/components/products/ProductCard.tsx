"use client";

import { useState, useContext } from "react";

import {
  Boxes,
  Layers3,
  Package,
  ShoppingCart,
  Tag,
  Plus,
  Minus,
  Check,
} from "lucide-react";

import Image from "next/image";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import {
  OrderContext,
  type Product,
  type OrderUnit,
  type OrderItem,
} from "@/Context/orderContext";

export default function ProductCard({ product }: { product: Product }) {
  // Local States
  const [isSelecting, setIsSelecting] = useState(false);

  const [selectedUnit, setSelectedUnit] = useState<OrderUnit>("carton");

  const [quantity, setQuantity] = useState(1);

  // Order Context
  const orderContext = useContext(OrderContext);

  // Check whether this product is already in the order list
  const isAlreadyAdded =
    orderContext?.orderList.some((item) => item.productId === product._id) ??
    false;

  // Stock Information
  const packageQuantity = Number(product.packageQuantity) || 0;

  const pieceQuantity = Number(product.pieceQuantity) || 0;

  const totalPieces = packageQuantity * pieceQuantity;

  // Category Labels
  const categoryLabels: Record<string, string> = {
    coffee: "Coffee & Beans",
    beverages: "Beverages",
    dairy: "Dairy Products",
    bakery: "Bakery & Snacks",
    sweets: "Sweets",
    packaging: "Packaging Materials",
    cups: "Cups & Accessories",
    others: "Others",
  };

  // Decrease Quantity
  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  // Increase Quantity
  const increaseQuantity = () => {
    setQuantity((prev) => Math.min(10, prev + 1));
  };

  // Add Product To Order List
  const handleAddRequest = () => {
    if (!orderContext) {
      console.error("OrderContext Provider is missing");
      return;
    }

    if (isAlreadyAdded) {
      return;
    }

    const newOrderItem: OrderItem = {
      productId: product._id,
      product,
      unit: selectedUnit,
      quantity,
    };

    orderContext.setOrderList((prev) => {
      const alreadyExists = prev.some((item) => item.productId === product._id);

      if (alreadyExists) {
        return prev;
      }

      return [...prev, newOrderItem];
    });

    // Reset Local States
    setIsSelecting(false);
    setQuantity(1);
    setSelectedUnit("carton");
  };

  return (
    <Card
      className={`group gap-0 overflow-hidden border py-0 shadow-sm transition-all duration-300 ${
        isAlreadyAdded
          ? "border-[#D8D3CD] bg-[#F1EFEC]"
          : "border-[#E7E2DC] bg-white hover:-translate-y-1 hover:shadow-lg hover:shadow-[#79543A]/10"
      }`}
    >
      {/* Product Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F5F1]">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.productName}
            unoptimized
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={`object-cover transition-transform duration-500 ${
              isAlreadyAdded
                ? "grayscale-[35%] opacity-80"
                : "group-hover:scale-105"
            }`}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#B8ADA3]">
            <Package size={48} strokeWidth={1.5} />
          </div>
        )}

        <Badge
          className={`absolute top-3 left-3 border-0 shadow-sm hover:bg-white ${
            isAlreadyAdded
              ? "bg-[#E7E2DC] text-[#77736E]"
              : "bg-white text-[#79543A]"
          }`}
        >
          {categoryLabels[product.category] || product.category}
        </Badge>
      </div>

      <CardContent className="p-5">
        {/* Product Title */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="line-clamp-1 text-lg font-bold text-[#111111]">
              {product.productName}
            </h3>

            <p className="mt-1 truncate text-xs text-[#77736E]">
              ID: {product._id}
            </p>
          </div>

          <Package size={20} className="shrink-0 text-[#79543A]" />
        </div>

        {/* Stock Information */}
        <div className="mt-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#77736E]">
              Stock Information
            </p>

            <Badge
              variant="outline"
              className="border-[#E7E2DC] text-[#79543A]"
            >
              {product.unit}
            </Badge>
          </div>

          <div className="space-y-3">
            {/* Total Packages */}
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-[#77736E]">
                <Layers3 size={16} />
                Total Packages
              </span>

              <span className="font-semibold text-[#111111]">
                {packageQuantity.toLocaleString()}
              </span>
            </div>

            {/* Pieces per Package */}
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-[#77736E]">
                <Package size={16} />
                Pieces / Package
              </span>

              <span className="font-semibold text-[#111111]">
                {pieceQuantity.toLocaleString()}
              </span>
            </div>

            {/* Total Pieces */}
            <div className="flex items-center justify-between rounded-lg bg-[#F7F5F1] p-3 text-sm">
              <span className="flex items-center gap-2 font-semibold text-[#79543A]">
                <Boxes size={17} />
                Total Pieces
              </span>

              <span className="text-base font-bold text-[#111111]">
                {totalPieces.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Order Selection */}
        <div className="mt-5">
          {isAlreadyAdded ? (
            /* Already Selected Product */
            <div
              role="status"
              className="space-y-2 rounded-lg border border-[#D8D3CD] bg-[#E7E2DC] p-3"
            >
              <div className="flex items-center justify-center gap-2 text-sm font-semibold text-[#79543A]">
                <Check size={18} />
                Product Selected
              </div>

              <p className="text-center text-xs leading-relaxed text-[#77736E]">
                This product is already selected. To edit, go to Orders page.
              </p>
            </div>
          ) : !isSelecting ? (
            /* Initial Add Button */
            <Button
              onClick={() => setIsSelecting(true)}
              type="button"
              className="h-11 w-full gap-2 bg-[#79543A] font-semibold text-white transition-colors hover:bg-[#5F402D]"
            >
              <ShoppingCart size={17} />
              Add To Order List
            </Button>
          ) : (
            /* Unit and Quantity Selection */
            <div className="space-y-4 rounded-lg border border-[#E7E2DC] bg-[#F7F5F1] p-3">
              {/* Unit Selection */}
              <div>
                <p className="mb-2 text-xs font-semibold text-[#77736E]">
                  Select Unit
                </p>

                <div className="grid grid-cols-3 gap-2">
                  {(["carton", "packet", "piece"] as const).map((unit) => (
                    <Button
                      key={unit}
                      type="button"
                      size="sm"
                      variant={selectedUnit === unit ? "default" : "outline"}
                      onClick={() => setSelectedUnit(unit)}
                      className={
                        selectedUnit === unit
                          ? "bg-[#79543A] text-white hover:bg-[#5F402D]"
                          : "border-[#E7E2DC] bg-white text-[#79543A]"
                      }
                    >
                      {unit.charAt(0).toUpperCase() + unit.slice(1)}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Quantity Counter */}
              <div>
                <p className="mb-2 text-xs font-semibold text-[#77736E]">
                  Select Quantity
                </p>

                <div className="flex items-center justify-between rounded-lg border border-[#E7E2DC] bg-white p-2">
                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    disabled={quantity <= 1}
                    onClick={decreaseQuantity}
                    className="h-9 w-9 border-[#E7E2DC] text-[#79543A]"
                  >
                    <Minus size={16} />
                  </Button>

                  <span className="text-lg font-bold text-[#111111]">
                    {quantity}
                  </span>

                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    disabled={quantity >= 10}
                    onClick={increaseQuantity}
                    className="h-9 w-9 border-[#E7E2DC] text-[#79543A]"
                  >
                    <Plus size={16} />
                  </Button>
                </div>
              </div>

              {/* Add Request */}
              <Button
                type="button"
                onClick={handleAddRequest}
                className="h-11 w-full gap-2 bg-[#79543A] font-semibold text-white hover:bg-[#5F402D]"
              >
                <Check size={17} />
                Add Request To Order
              </Button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-5 flex items-center gap-2 border-t border-[#E7E2DC] pt-4 text-xs text-[#77736E]">
          <Tag size={14} />
          <span>Inventory Product</span>
        </div>
      </CardContent>
    </Card>
  );
}
