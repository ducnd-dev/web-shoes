"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function CheckoutForm() {
  return (
    <form className="space-y-6 rounded-lg border border-border bg-card p-6">
      <h2 className="text-lg font-semibold text-foreground">Shipping address</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="first-name">First name</Label>
          <Input id="first-name" placeholder="John" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="last-name">Last name</Label>
          <Input id="last-name" placeholder="Doe" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Input id="address" placeholder="123 Main St" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input id="city" placeholder="San Francisco" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="postal">Postal code</Label>
          <Input id="postal" placeholder="94102" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="country">Country</Label>
        <Input id="country" placeholder="United States" />
      </div>
      <Button type="submit" className="w-full" disabled>
        Place order
      </Button>
    </form>
  );
}
