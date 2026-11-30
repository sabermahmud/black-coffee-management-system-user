"use client";

import { useContext } from "react";
import Image from "next/image";
import {
  ShoppingCart,
  Package,
  Plus,
  Minus,
  Trash2,
  ClipboardList,
} from "lucide-react";

import { OrderContext, type OrderUnit } from "@/Context/orderContext";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function OrderPage() {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error("Page must be inside OrderProvider");
  }

  const { orderList, setOrderList } = context;

  // Increase Quantity
  const increaseQuantity = (productId: string) => {
    setOrderList((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? {
              ...item,
              quantity: Math.min(10, item.quantity + 1),
            }
          : item,
      ),
    );
  };

  // Decrease Quantity
  const decreaseQuantity = (productId: string) => {
    setOrderList((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? {
              ...item,
              quantity: Math.max(1, item.quantity - 1),
            }
          : item,
      ),
    );
  };

  // Change Unit
  const changeUnit = (productId: string, unit: OrderUnit) => {
    setOrderList((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, unit } : item,
      ),
    );
  };

  // Remove Product
  const removeProduct = (productId: string) => {
    setOrderList((prev) => prev.filter((item) => item.productId !== productId));
  };

  // Summary
  const totalItems = orderList.length;

  const totalQuantity = orderList.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <div className="min-h-screen bg-[#F7F5F1] p-4 md:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2">
              <ShoppingCart className="text-[#79543A]" size={26} />
              <h1 className="text-2xl font-bold text-[#111111]">Order List</h1>
            </div>

            <p className="mt-2 text-sm text-[#77736E]">
              Review and manage your selected products.
            </p>
          </div>

          <Badge className="w-fit border-0 bg-[#79543A] px-4 py-2 text-white hover:bg-[#79543A]">
            {totalItems} {totalItems === 1 ? "Product" : "Products"}
          </Badge>
        </div>

        {/* Order Summary */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Card className="border-[#E7E2DC] shadow-sm">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-[#F7F5F1] p-3">
                <ClipboardList size={24} className="text-[#79543A]" />
              </div>

              <div>
                <p className="text-sm text-[#77736E]">Total Products</p>
                <p className="text-2xl font-bold text-[#111111]">
                  {totalItems}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#E7E2DC] shadow-sm">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-[#F7F5F1] p-3">
                <Package size={24} className="text-[#79543A]" />
              </div>

              <div>
                <p className="text-sm text-[#77736E]">Total Quantity</p>
                <p className="text-2xl font-bold text-[#111111]">
                  {totalQuantity}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Order Products */}
        <Card className="gap-0 border-[#E7E2DC] shadow-sm">
          <CardHeader className="border-b border-[#E7E2DC] px-5 py-4">
            <CardTitle className="text-base font-bold text-[#111111]">
              Selected Products
            </CardTitle>
          </CardHeader>

          <CardContent className="p-5">
            {orderList.length === 0 ? (
              /* Empty State */
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="rounded-full bg-[#F7F5F1] p-5">
                  <ShoppingCart size={38} className="text-[#79543A]" />
                </div>

                <h2 className="mt-5 text-lg font-bold text-[#111111]">
                  Your Order List Is Empty
                </h2>

                <p className="mt-2 max-w-sm text-sm text-[#77736E]">
                  You haven't selected any products yet. Go to the Products page
                  and add products to your order list.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {orderList.map((item) => (
                  <div
                    key={item.productId}
                    className="flex flex-col gap-4 rounded-xl border border-[#E7E2DC] bg-white p-4 sm:flex-row sm:items-center"
                  >
                    {/* Product Information */}
                    <div className="flex min-w-0 flex-1 items-center gap-4">
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F7F5F1]">
                        {item.product.imageUrl ? (
                          <Image
                            src={item.product.imageUrl}
                            alt={item.product.productName}
                            fill
                            unoptimized
                            sizes="80px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <Package size={28} className="text-[#B8ADA3]" />
                          </div>
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-bold text-[#111111]">
                          {item.product.productName}
                        </h3>

                        <p className="mt-1 truncate text-xs text-[#77736E]">
                          ID: {item.productId}
                        </p>

                        <Badge
                          variant="outline"
                          className="mt-2 border-[#E7E2DC] text-[#79543A]"
                        >
                          {item.product.category}
                        </Badge>
                      </div>
                    </div>

                    {/* Unit Selection */}
                    <div className="w-full sm:w-32">
                      <label
                        htmlFor={`unit-${item.productId}`}
                        className="mb-2 block text-xs font-semibold text-[#77736E]"
                      >
                        Unit
                      </label>

                      <select
                        id={`unit-${item.productId}`}
                        value={item.unit}
                        onChange={(event) =>
                          changeUnit(
                            item.productId,
                            event.target.value as OrderUnit,
                          )
                        }
                        className="h-10 w-full rounded-md border border-[#E7E2DC] bg-white px-3 text-sm text-[#79543A] outline-none focus:ring-2 focus:ring-[#79543A]/20"
                      >
                        <option value="carton">Carton</option>
                        <option value="packet">Packet</option>
                        <option value="piece">Piece</option>
                      </select>
                    </div>

                    {/* Quantity Counter */}
                    <div className="w-full sm:w-32">
                      <p className="mb-2 text-xs font-semibold text-[#77736E]">
                        Quantity
                      </p>

                      <div className="flex h-10 items-center justify-between rounded-md border border-[#E7E2DC] bg-white px-1">
                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          disabled={item.quantity <= 1}
                          onClick={() => decreaseQuantity(item.productId)}
                          className="h-8 w-8 text-[#79543A]"
                        >
                          <Minus size={15} />
                        </Button>

                        <span className="font-semibold text-[#111111]">
                          {item.quantity}
                        </span>

                        <Button
                          type="button"
                          size="icon"
                          variant="ghost"
                          disabled={item.quantity >= 10}
                          onClick={() => increaseQuantity(item.productId)}
                          className="h-8 w-8 text-[#79543A]"
                        >
                          <Plus size={15} />
                        </Button>
                      </div>
                    </div>

                    {/* Remove Product */}
                    <div className="flex justify-end sm:justify-center">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        onClick={() => removeProduct(item.productId)}
                        className="border-[#E7E2DC] text-[#DC4444] hover:border-[#DC4444] hover:bg-red-50 hover:text-[#DC4444]"
                        aria-label={`Remove ${item.product.productName}`}
                      >
                        <Trash2 size={17} />
                      </Button>
                    </div>
                  </div>
                ))}
                <div className="w-full">
                  <button className=" bg-[#79543A] px-4 py-2 text-white font-bold hover:bg-[#79543A] w-full rounded-lg ">Confirm Request</button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
