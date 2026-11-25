
"use client";

import {
  createContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

// Product information
export type Product = {
  _id: string;
  productName: string;
  category: string;
  imageUrl: string;
  boxPrice: string | number;
  piecePrice: string | number;
  packageQuantity: string | number;
  pieceQuantity: string | number;
  unit: string;
};

// Available order units
export type OrderUnit = "carton" | "packet" | "piece";

// Single order item
export type OrderItem = {
  productId: string;
  product: Product;
  unit: OrderUnit;
  quantity: number;
};

// Context structure
type OrderContextType = {
  orderList: OrderItem[];
  setOrderList: Dispatch<SetStateAction<OrderItem[]>>;
};

// Create Context
export const OrderContext =
  createContext<OrderContextType | null>(null);

// Context Provider
export default function OrderProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [orderList, setOrderList] = useState<OrderItem[]>([]);

  return (
    <OrderContext.Provider
      value={{
        orderList,
        setOrderList,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}
