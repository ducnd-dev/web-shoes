"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function HomeNewsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // UI only - no backend
    setEmail("");
  };

  return (
    <section className="border-b border-border bg-muted/30 py-12 md:py-16">
      <div className="container mx-auto max-w-xl px-4 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Stay in the loop
        </h2>
        <p className="mt-2 text-muted-foreground">
          Get updates on new drops and exclusive offers.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 sm:max-w-xs"
          />
          <Button type="submit">Subscribe</Button>
        </form>
      </div>
    </section>
  );
}
