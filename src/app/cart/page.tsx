import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";

export const metadata: Metadata = {
  title: "Bag",
  description: "Your LUMINITE bag.",
};

export default function CartPage() {
  return <CartView />;
}
