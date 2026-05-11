"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cartSubtotal, useCart } from "@/store/cart";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";
import { IconArrowRight, IconCheck, IconShield } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";

const steps = ["Delivery", "Shipping", "Payment", "Review"] as const;

export function CheckoutView() {
  const [step, setStep] = useState(0);
  const [method, setMethod] = useState<"aurum" | "standard">("aurum");
  const [pay, setPay] = useState<"card" | "apple" | "crypto">("card");
  const [done, setDone] = useState(false);
  const { lines, clear } = useCart();
  const subtotal = cartSubtotal(lines);
  const shipping = method === "aurum" ? 0 : 0;
  const total = subtotal + shipping;

  const next = () => {
    if (step < steps.length - 1) setStep(step + 1);
    else {
      setDone(true);
      setTimeout(() => clear(), 1500);
    }
  };

  if (done) return <ConfirmationView total={total} />;

  return (
    <div className="min-h-[100svh] pt-[calc(var(--nav-height)+20px)]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="mb-10 flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest2 text-fog">
            <IconShield size={12} /> 256-bit secure checkout
          </div>
        </div>

        <ProgressBar step={step} />

        <div className="mt-10 grid gap-10 md:grid-cols-12">
          <section className="md:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="card-bevel rounded-3xl p-6 md:p-10"
              >
                {step === 0 && <DeliveryStep />}
                {step === 1 && (
                  <ShippingStep method={method} setMethod={setMethod} />
                )}
                {step === 2 && <PaymentStep pay={pay} setPay={setPay} />}
                {step === 3 && <ReviewStep method={method} pay={pay} />}
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={() => setStep(Math.max(0, step - 1))}
                disabled={step === 0}
                className="font-mono text-[10px] uppercase tracking-widest2 text-fog hover:text-platinum disabled:opacity-40"
              >
                ← Back
              </button>
              <button onClick={next} className="btn btn-primary">
                {step === steps.length - 1 ? "Place order" : "Continue"}
                <IconArrowRight size={14} />
              </button>
            </div>
          </section>

          <aside className="md:col-span-5">
            <div className="sticky top-[calc(var(--nav-height)+24px)] card-bevel rounded-3xl p-6">
              <div className="eyebrow">Order</div>
              <ul className="mt-4 space-y-3">
                {lines.length === 0 && (
                  <li className="rounded-2xl border border-dashed border-white/10 p-6 text-center text-sm text-fog">
                    Your bag is empty. <Link className="text-platinum" href="/collections/signature">Explore</Link>
                  </li>
                )}
                {lines.map((l) => (
                  <li key={l.lineId} className="flex gap-3">
                    <div
                      className="relative h-16 w-14 shrink-0 overflow-hidden rounded-xl"
                      style={{
                        background: `radial-gradient(100% 80% at 50% 20%, ${l.accentHex}33, transparent 60%), #0a0a10`,
                      }}
                    >
                      <Image
                        src={l.image}
                        alt={l.productTitle}
                        fill
                        sizes="56px"
                        className="object-cover opacity-90"
                      />
                    </div>
                    <div className="flex flex-1 flex-col">
                      <span className="font-display text-base text-platinum">
                        {l.productTitle}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
                        {l.size} · Qty {l.quantity}
                      </span>
                    </div>
                    <span className="font-mono text-sm text-platinum">
                      {formatPrice(l.unitPrice * l.quantity, l.currency)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 space-y-2 border-t border-white/5 pt-4 font-mono text-sm text-fog">
                <Row label="Subtotal" value={formatPrice(subtotal, "USD")} />
                <Row
                  label="Shipping"
                  value={shipping === 0 ? "Complimentary" : formatPrice(shipping, "USD")}
                />
                <Row label="Tax" value="Included" />
              </div>
              <div className="mt-4 flex items-baseline justify-between border-t border-white/5 pt-4">
                <span className="eyebrow">Total</span>
                <span className="metallic-text font-display text-3xl">
                  {formatPrice(total, "USD")}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between">
      <span>{label}</span>
      <span className="text-platinum">{value}</span>
    </div>
  );
}

function ProgressBar({ step }: { step: number }) {
  return (
    <ol className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest2 text-fog">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2">
          <span
            className={cn(
              "flex h-7 items-center rounded-full border px-3 transition",
              i === step
                ? "border-aurum/60 bg-metallic-gold text-obsidian"
                : i < step
                ? "border-white/15 bg-white/[0.03] text-platinum"
                : "border-white/10 bg-transparent",
            )}
          >
            {i < step ? <IconCheck size={12} /> : `0${i + 1}`}
            <span className="ml-2">{s}</span>
          </span>
          {i < steps.length - 1 && (
            <span className="hidden h-px w-10 bg-white/10 md:block" />
          )}
        </li>
      ))}
    </ol>
  );
}

function DeliveryStep() {
  return (
    <div>
      <div className="eyebrow">01 · Delivery</div>
      <h2 className="display-md mt-3">Where shall we send it?</h2>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Input label="Email" name="email" type="email" />
        <Input label="Phone" name="phone" />
        <Input label="First name" name="first" />
        <Input label="Last name" name="last" />
        <Input label="Address" name="addr" className="md:col-span-2" />
        <Input label="City" name="city" />
        <Input label="Postal code" name="zip" />
        <Input label="Country" name="country" className="md:col-span-2" />
      </div>
    </div>
  );
}

function ShippingStep({
  method,
  setMethod,
}: {
  method: "aurum" | "standard";
  setMethod: (m: "aurum" | "standard") => void;
}) {
  return (
    <div>
      <div className="eyebrow">02 · Shipping</div>
      <h2 className="display-md mt-3">Courier tier</h2>
      <div className="mt-8 grid gap-3">
        <Method
          id="aurum"
          title="Aurum Courier · Carbon-neutral"
          body="1–2 business days · Signed · Gift box ready"
          price="Complimentary"
          active={method === "aurum"}
          onClick={() => setMethod("aurum")}
        />
        <Method
          id="standard"
          title="Standard Atelier"
          body="3–5 business days · Tracked"
          price="$0"
          active={method === "standard"}
          onClick={() => setMethod("standard")}
        />
      </div>
    </div>
  );
}

function Method({
  title,
  body,
  price,
  active,
  onClick,
}: {
  id: string;
  title: string;
  body: string;
  price: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition",
        active
          ? "border-aurum/60 bg-white/[0.03]"
          : "border-white/10 bg-white/[0.02] hover:border-white/30",
      )}
    >
      <div>
        <div className="font-display text-xl text-platinum">{title}</div>
        <div className="mt-1 font-mono text-[10px] uppercase tracking-widest2 text-fog">
          {body}
        </div>
      </div>
      <div className="metallic-text font-display text-xl">{price}</div>
    </button>
  );
}

function PaymentStep({
  pay,
  setPay,
}: {
  pay: "card" | "apple" | "crypto";
  setPay: (p: "card" | "apple" | "crypto") => void;
}) {
  return (
    <div>
      <div className="eyebrow">03 · Payment</div>
      <h2 className="display-md mt-3">Secure payment</h2>

      <div className="mt-6 inline-flex rounded-full border border-white/10 p-1 font-mono text-[10px] uppercase tracking-widest2">
        {(
          [
            ["card", "Card"],
            ["apple", "Apple Pay"],
            ["crypto", "Crypto"],
          ] as const
        ).map(([k, l]) => (
          <button
            key={k}
            onClick={() => setPay(k)}
            className={cn(
              "rounded-full px-4 py-2 transition",
              pay === k
                ? "bg-metallic-gold text-obsidian"
                : "text-fog hover:text-platinum",
            )}
          >
            {l}
          </button>
        ))}
      </div>

      {pay === "card" && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <Input label="Card number" name="card" className="md:col-span-2" />
          <Input label="Expiry" name="exp" />
          <Input label="CVC" name="cvc" />
          <Input label="Name on card" name="cardname" className="md:col-span-2" />
        </div>
      )}
      {pay === "apple" && (
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-sm text-fog">
          You’ll authenticate with your device on the next step.
        </div>
      )}
      {pay === "crypto" && (
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-sm text-fog">
          USDC / ETH accepted via our partner. Address reveals after review.
        </div>
      )}
    </div>
  );
}

function ReviewStep({
  method,
  pay,
}: {
  method: "aurum" | "standard";
  pay: "card" | "apple" | "crypto";
}) {
  return (
    <div>
      <div className="eyebrow">04 · Review</div>
      <h2 className="display-md mt-3">One last look.</h2>
      <dl className="mt-8 grid gap-4 md:grid-cols-2">
        <Summary label="Shipping" value={method === "aurum" ? "Aurum Courier" : "Standard Atelier"} />
        <Summary label="Payment" value={pay === "card" ? "Card ••• 4242" : pay === "apple" ? "Apple Pay" : "USDC · Crypto"} />
        <Summary label="Delivery" value="1–2 business days" />
        <Summary label="Edition" value="Atelier 007 · Signed" />
      </dl>
    </div>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-5">
      <dt className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
        {label}
      </dt>
      <dd className="mt-1 font-display text-xl text-platinum">{value}</dd>
    </div>
  );
}

function Input({
  label,
  name,
  type = "text",
  className,
}: {
  label: string;
  name: string;
  type?: string;
  className?: string;
}) {
  return (
    <label className={className}>
      <span className="font-mono text-[10px] uppercase tracking-widest2 text-fog">
        {label}
      </span>
      <input
        name={name}
        type={type}
        placeholder={label}
        autoComplete="off"
        className="mt-2 w-full rounded-full border border-white/10 bg-white/[0.02] px-5 py-3 text-sm text-platinum placeholder:text-fog focus:border-aurum/60 focus:outline-none"
      />
    </label>
  );
}

function ConfirmationView({ total }: { total: number }) {
  return (
    <div className="grid min-h-[100svh] place-items-center px-6">
      <div className="mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-aurum/60 bg-gradient-to-b from-aurum/20 to-transparent"
        >
          <IconCheck size={42} className="text-aurumHi" />
        </motion.div>
        <h1 className="display-hero mt-10">
          <span className="metallic-text">Received.</span>
        </h1>
        <p className="mt-6 max-w-[42ch] mx-auto text-base leading-relaxed text-fog">
          Your order has been received and is entering our atelier queue.
          You will receive tracking within 24 hours.
        </p>
        <p className="mt-3 font-mono text-sm text-platinum">
          Order total · {formatPrice(total, "USD")}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-primary">
            Back home
          </Link>
          <Link href="/collections/signature" className="btn btn-ghost">
            Keep exploring
          </Link>
        </div>
      </div>
    </div>
  );
}
