import Link from "next/link";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { OrderSummary } from "@/components/checkout/OrderSummary";

export default function CheckoutPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        href="/products"
        className="mb-8 inline-block text-sm text-muted-foreground hover:text-foreground"
      >
        ← Continue shopping
      </Link>
      <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground">
        Checkout
      </h1>
      <div className="grid gap-8 lg:grid-cols-2">
        <CheckoutForm />
        <OrderSummary />
      </div>
    </div>
  );
}
