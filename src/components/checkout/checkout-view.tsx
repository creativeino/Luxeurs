"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Lock,
  RefreshCcw,
  ShieldCheck,
  Tag,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Price, useHydrated, useMoney } from "@/components/shared/price";
import {
  checkoutSchema,
  paymentOptions,
  shippingOptions,
  stepOneFields,
  type CheckoutValues,
} from "@/lib/checkout";
import { cartSubtotal, useCart } from "@/lib/store";
import { createOrderId, saveOrder, type Order } from "@/lib/order";
import { site } from "@/lib/collections";
import { cn } from "@/lib/utils";

const steps = [
  { id: 1, label: "Contact & address" },
  { id: 2, label: "Delivery" },
  { id: 3, label: "Payment" },
] as const;

function Field({
  label,
  error,
  children,
  className,
  hint,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
  hint?: string;
}) {
  return (
    <div className={className}>
      <Label>{label}</Label>
      {children}
      {error ? (
        <p className="mt-1.5 text-[10px] text-oxblood">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-[10px] text-stone/80">{hint}</p>
      ) : null}
    </div>
  );
}

function SummaryRow({
  label,
  value,
  strong,
  accent,
}: {
  label: string;
  value: React.ReactNode;
  strong?: boolean;
  accent?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <dt className={cn("text-[12px]", strong ? "text-ink" : "text-stone")}>{label}</dt>
      <dd className={cn("text-[12px]", strong && "text-[16px]", accent ? "text-oxblood" : "text-ink")}>
        {value}
      </dd>
    </div>
  );
}

export function CheckoutView() {
  const router = useRouter();
  const hydrated = useHydrated();
  const items = useCart((s) => s.items);
  const clear = useCart((s) => s.clear);
  const money = useMoney();

  const [step, setStep] = React.useState<1 | 2 | 3>(1);
  const [promoInput, setPromoInput] = React.useState("");
  const [promo, setPromo] = React.useState<string | null>(null);
  const [placed, setPlaced] = React.useState(false);

  const form = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
      firstName: "",
      lastName: "",
      phone: "",
      address: "",
      apartment: "",
      city: "",
      province: "",
      postalCode: "",
      country: "Pakistan",
      notes: "",
      shipping: "standard",
      payment: "cod",
      cardName: "",
      cardNumber: "",
      cardExpiry: "",
      cardCvc: "",
      terms: false,
    },
  });

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = form;

  const shipping = watch("shipping");
  const payment = watch("payment");
  const terms = watch("terms");

  const subtotal = cartSubtotal(items);
  const discount = promo ? Math.round(subtotal * 0.1) : 0;
  const shippingFee = shipping === "express" ? 500 : subtotal - discount >= site.freeShippingThreshold ? 0 : 250;
  const total = subtotal - discount + shippingFee;

  async function next() {
    if (step === 1) {
      const valid = await trigger([...stepOneFields]);
      if (!valid) {
        toast.error("Please check the highlighted fields.");
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
    window.scrollTo({ top: 100, behavior: "smooth" });
  }

  function back() {
    setStep((s) => (s === 1 ? 1 : ((s - 1) as 1 | 2 | 3)));
    window.scrollTo({ top: 100, behavior: "smooth" });
  }

  function applyPromo(e: React.FormEvent) {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === "LUXE10") {
      setPromo("LUXE10");
      toast.success("Promo applied — 10% off your order.");
    } else {
      toast.error("That code isn't valid.", { description: "Try LUXE10 for 10% off." });
    }
  }

  async function onSubmit(values: CheckoutValues) {
    if (!values.terms) {
      setError("terms", { message: "Please accept the terms to place your order." });
      return;
    }

    if (values.payment === "card") {
      const digits = (values.cardNumber ?? "").replace(/\s/g, "");
      let invalid = false;
      if (!/^\d{15,16}$/.test(digits)) {
        setError("cardNumber", { message: "Enter a valid 16-digit card number." });
        invalid = true;
      }
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(values.cardExpiry ?? "")) {
        setError("cardExpiry", { message: "Use MM/YY format." });
        invalid = true;
      }
      if (!/^\d{3,4}$/.test(values.cardCvc ?? "")) {
        setError("cardCvc", { message: "Enter the 3 or 4 digit CVC." });
        invalid = true;
      }
      if (invalid) return;
    }

    await new Promise((resolve) => setTimeout(resolve, 900));

    const order: Order = {
      id: createOrderId(),
      createdAt: new Date().toISOString(),
      email: values.email,
      name: `${values.firstName} ${values.lastName}`.trim(),
      phone: values.phone,
      address: [values.address, values.apartment].filter(Boolean).join(", "),
      city: values.city,
      province: values.province,
      postalCode: values.postalCode,
      country: values.country,
      notes: values.notes,
      shipping: values.shipping,
      payment: values.payment,
      items,
      subtotal,
      discount,
      shippingFee,
      total,
    };

    saveOrder(order);
    clear();
    setPlaced(true);
    toast.success("Order placed", { description: `Your order number is ${order.id}` });
    router.push(`/checkout/success?order=${order.id}`);
  }

  if (!hydrated) {
    return (
      <section className="wrap py-14">
        <div className="h-10 w-56 animate-pulse bg-cream" />
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px]">
          <div className="h-[520px] animate-pulse bg-cream/70" />
          <div className="h-72 animate-pulse bg-cream/70" />
        </div>
      </section>
    );
  }

  if (items.length === 0 && !placed) {
    return (
      <section className="wrap flex min-h-[55vh] flex-col items-center justify-center py-20 text-center">
        <h1 className="font-display text-[clamp(2.4rem,5vw,3.6rem)] text-ink">Nothing to check out.</h1>
        <p className="mt-3 max-w-sm text-sm text-stone">
          Your bag is empty. Add a piece or two and come back — we&rsquo;ll keep your details ready.
        </p>
        <Button asChild className="mt-7">
          <Link href="/collections/new-arrivals">Shop new arrivals</Link>
        </Button>
      </section>
    );
  }

  return (
    <section className="wrap py-10 md:py-14">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="eyebrow text-oxblood">Secure checkout</p>
          <h1 className="mt-2 font-display text-[clamp(2.4rem,4.6vw,3.6rem)] leading-none text-ink">
            Checkout
          </h1>
        </div>
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-stone hover:text-ink"
        >
          <ArrowLeft className="size-3.5" /> Back to bag
        </Link>
      </div>

      <ol className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
        {steps.map((s, i) => {
          const done = step > s.id;
          const active = step === s.id;
          return (
            <li key={s.id} className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => done && setStep(s.id as 1 | 2 | 3)}
                disabled={!done}
                className={cn("flex items-center gap-2.5", done && "cursor-pointer")}
              >
                <span
                  className={cn(
                    "flex size-7 items-center justify-center rounded-full border text-[10px] transition-colors",
                    active
                      ? "border-ink bg-ink text-paper"
                      : done
                        ? "border-ink text-ink"
                        : "border-ink/20 text-stone",
                  )}
                >
                  {done ? <Check className="size-3" /> : s.id}
                </span>
                <span
                  className={cn(
                    "text-[9px] uppercase tracking-[0.16em]",
                    active || done ? "text-ink" : "text-stone",
                  )}
                >
                  {s.label}
                </span>
              </button>
              {i < steps.length - 1 && <span className="hidden h-px w-8 bg-ink/15 sm:block" />}
            </li>
          );
        })}
      </ol>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_400px] lg:gap-14"
      >
        <div>
          {step === 1 && (
            <div className="space-y-6">
              <div className="border border-border bg-paper p-5 sm:p-7">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-2xl text-ink">Contact</h2>
                  <span className="text-[9px] uppercase tracking-[0.16em] text-stone">01</span>
                </div>
                <p className="mt-1 text-[11px] text-stone">
                  We&rsquo;ll email your receipt and delivery updates here.
                </p>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <Field label="Email address" error={errors.email?.message} className="sm:col-span-2">
                    <Input
                      {...register("email")}
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                    />
                  </Field>
                  <Field label="Phone number" error={errors.phone?.message} className="sm:col-span-2">
                    <Input
                      {...register("phone")}
                      type="tel"
                      autoComplete="tel"
                      placeholder="+92 300 0000000"
                    />
                  </Field>
                </div>
              </div>

              <div className="border border-border bg-paper p-5 sm:p-7">
                <div className="flex items-baseline justify-between">
                  <h2 className="font-display text-2xl text-ink">Delivery address</h2>
                  <span className="text-[9px] uppercase tracking-[0.16em] text-stone">02</span>
                </div>
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <Field label="First name" error={errors.firstName?.message}>
                    <Input {...register("firstName")} autoComplete="given-name" placeholder="Ayesha" />
                  </Field>
                  <Field label="Last name" error={errors.lastName?.message}>
                    <Input {...register("lastName")} autoComplete="family-name" placeholder="Khan" />
                  </Field>
                  <Field
                    label="Street address"
                    error={errors.address?.message}
                    className="sm:col-span-2"
                  >
                    <Input
                      {...register("address")}
                      autoComplete="address-line1"
                      placeholder="House 12, Street 4, Clifton"
                    />
                  </Field>
                  <Field label="Apartment, floor, etc. (optional)" className="sm:col-span-2">
                    <Input {...register("apartment")} autoComplete="address-line2" placeholder="" />
                  </Field>
                  <Field label="City" error={errors.city?.message}>
                    <Input {...register("city")} autoComplete="address-level2" placeholder="Karachi" />
                  </Field>
                  <Field label="Province / state" error={errors.province?.message}>
                    <Input {...register("province")} autoComplete="address-level1" placeholder="Sindh" />
                  </Field>
                  <Field label="Postal code" error={errors.postalCode?.message}>
                    <Input {...register("postalCode")} autoComplete="postal-code" placeholder="75600" />
                  </Field>
                  <Field label="Country" error={errors.country?.message}>
                    <select
                      {...register("country")}
                      className="h-12 w-full border-b border-ink/20 bg-transparent text-[15px] text-ink outline-none focus:border-oxblood"
                    >
                      {[
                        "Pakistan",
                        "United Arab Emirates",
                        "Saudi Arabia",
                        "United Kingdom",
                        "United States",
                        "Canada",
                        "Bangladesh",
                      ].map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Order notes (optional)" className="sm:col-span-2">
                    <Textarea
                      {...register("notes")}
                      placeholder="Gift wrap, delivery instructions, anything we should know…"
                      className="min-h-20"
                    />
                  </Field>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="border border-border bg-paper p-5 sm:p-7">
              <h2 className="font-display text-2xl text-ink">Delivery method</h2>
              <p className="mt-1 text-[11px] text-stone">
                All orders are tracked. Dispatched from our Karachi studio within 48 hours.
              </p>
              <RadioGroup
                value={shipping}
                onValueChange={(value) => setValue("shipping", value as "standard" | "express")}
                className="mt-6 space-y-3"
              >
                {shippingOptions.map((option) => (
                  <label
                    key={option.id}
                    htmlFor={`ship-${option.id}`}
                    className={cn(
                      "flex cursor-pointer items-start gap-4 border p-4 transition-colors sm:p-5",
                      shipping === option.id
                        ? "border-oxblood bg-oxblood/[0.03]"
                        : "border-border hover:border-ink/30",
                    )}
                  >
                    <RadioGroupItem value={option.id} id={`ship-${option.id}`} className="mt-0.5" />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-[13px] text-ink">{option.title}</span>
                        <span className="text-[12px] text-ink">
                          {option.id === "standard" && subtotal - discount >= site.freeShippingThreshold
                            ? "Complimentary"
                            : money(option.price)}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-stone">{option.detail}</p>
                      <p className="mt-0.5 text-[10px] text-stone/70">{option.note}</p>
                    </div>
                  </label>
                ))}
              </RadioGroup>
              <p className="mt-5 flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] text-stone">
                <Truck className="size-4 text-oxblood" strokeWidth={1.4} /> Free delivery over{" "}
                {money(site.freeShippingThreshold)}
              </p>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="border border-border bg-paper p-5 sm:p-7">
                <h2 className="font-display text-2xl text-ink">Payment</h2>
                <p className="mt-1 text-[11px] text-stone">All transactions are secure and encrypted.</p>
                <RadioGroup
                  value={payment}
                  onValueChange={(value) => setValue("payment", value as "cod" | "card" | "bank")}
                  className="mt-6 space-y-3"
                >
                  {paymentOptions.map((option) => (
                    <div key={option.id}>
                      <label
                        htmlFor={`pay-${option.id}`}
                        className={cn(
                          "flex cursor-pointer items-start gap-4 border p-4 transition-colors sm:p-5",
                          payment === option.id
                            ? "border-oxblood bg-oxblood/[0.03]"
                            : "border-border hover:border-ink/30",
                        )}
                      >
                        <RadioGroupItem value={option.id} id={`pay-${option.id}`} className="mt-0.5" />
                        <div className="flex-1">
                          <span className="flex items-center gap-2 text-[13px] text-ink">
                            {option.title}
                            {option.id === "card" && <CreditCard className="size-3.5 text-stone" />}
                          </span>
                          <p className="mt-1 text-[11px] leading-relaxed text-stone">{option.detail}</p>
                        </div>
                      </label>

                      {option.id === "card" && payment === "card" && (
                        <div className="mt-3 border border-border bg-cream/40 p-4 sm:p-5">
                          <div className="grid gap-5 sm:grid-cols-2">
                            <Field
                              label="Name on card"
                              error={errors.cardName?.message}
                              className="sm:col-span-2"
                            >
                              <Input
                                {...register("cardName")}
                                autoComplete="cc-name"
                                placeholder="Ayesha Khan"
                              />
                            </Field>
                            <Field
                              label="Card number"
                              error={errors.cardNumber?.message}
                              className="sm:col-span-2"
                            >
                              <Input
                                {...register("cardNumber")}
                                inputMode="numeric"
                                autoComplete="cc-number"
                                placeholder="4242 4242 4242 4242"
                              />
                            </Field>
                            <Field label="Expiry" error={errors.cardExpiry?.message}>
                              <Input
                                {...register("cardExpiry")}
                                autoComplete="cc-exp"
                                placeholder="MM/YY"
                              />
                            </Field>
                            <Field label="CVC" error={errors.cardCvc?.message}>
                              <Input
                                {...register("cardCvc")}
                                inputMode="numeric"
                                autoComplete="cc-csc"
                                placeholder="123"
                              />
                            </Field>
                          </div>
                          <p className="mt-4 flex items-center gap-1.5 text-[10px] text-stone">
                            <Lock className="size-3" /> Demo checkout — no real payment will be taken.
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="border border-border bg-paper p-5 sm:p-7">
                <label className="flex cursor-pointer items-start gap-3">
                  <Checkbox
                    checked={terms}
                    onCheckedChange={(value) => setValue("terms", value === true, { shouldValidate: true })}
                    className="mt-0.5"
                  />
                  <span className="text-[11px] leading-relaxed text-stone">
                    I agree to the{" "}
                    <Link href="/pages/terms-conditions" className="text-ink underline underline-offset-2">
                      terms &amp; conditions
                    </Link>{" "}
                    and the{" "}
                    <Link
                      href="/pages/exchange-refund-policy"
                      className="text-ink underline underline-offset-2"
                    >
                      exchange &amp; refund policy
                    </Link>
                    .
                  </span>
                </label>
                {errors.terms?.message && (
                  <p className="mt-2 text-[10px] text-oxblood">{errors.terms.message}</p>
                )}
                <Button type="submit" size="lg" disabled={isSubmitting} className="mt-5 w-full">
                  {isSubmitting ? "Placing your order…" : `Place order · ${money(total)}`}
                </Button>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-stone">
                  <ShieldCheck className="size-3.5 text-oxblood" /> Encrypted &amp; secure checkout
                </p>
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center justify-between gap-4">
            {step > 1 ? (
              <button
                type="button"
                onClick={back}
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-stone hover:text-ink"
              >
                <ArrowLeft className="size-3.5" /> Back
              </button>
            ) : (
              <Link
                href="/cart"
                className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-stone hover:text-ink"
              >
                <ArrowLeft className="size-3.5" /> Back to bag
              </Link>
            )}

            {step < 3 && (
              <Button type="button" onClick={next} className="min-w-[190px]">
                {step === 1 ? "Continue to delivery" : "Continue to payment"}
                <ArrowRight className="size-4" />
              </Button>
            )}
          </div>
        </div>

        <aside className="border border-border bg-cream/40 p-5 sm:p-6 lg:sticky lg:top-24">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-2xl text-ink">Order summary</h2>
            <Link
              href="/cart"
              className="text-[9px] uppercase tracking-[0.16em] text-stone underline-offset-4 hover:text-ink hover:underline"
            >
              Edit
            </Link>
          </div>

          <ul className="thin-scrollbar mt-4 max-h-[300px] space-y-4 overflow-y-auto pr-1">
            {items.map((item) => (
              <li key={item.key} className="flex items-center gap-3">
                <div className="relative aspect-[4/5] w-12 shrink-0 overflow-hidden bg-cream">
                  <Image src={item.image} alt={item.name} fill sizes="48px" className="object-cover" />
                  <span className="absolute right-0 top-0 flex size-4 items-center justify-center bg-ink text-[8px] text-paper">
                    {item.qty}
                  </span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] text-ink">{item.name}</p>
                  <p className="mt-0.5 text-[9px] uppercase tracking-[0.12em] text-stone">
                    {item.size}
                  </p>
                </div>
                <Price amount={item.price * item.qty} className="text-[11px] text-ink" />
              </li>
            ))}
          </ul>

          <form onSubmit={applyPromo} className="mt-5 flex gap-2 border-t border-border pt-4">
            <div className="relative flex-1">
              <Tag className="pointer-events-none absolute left-0 top-1/2 size-3.5 -translate-y-1/2 text-stone" />
              <Input
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder={promo ? promo : "Promo code"}
                className="h-10 pl-5 text-[12px]"
                aria-label="Promo code"
              />
            </div>
            <button
              type="submit"
              className="border border-ink/25 px-4 text-[9px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              Apply
            </button>
          </form>

          <dl className="mt-4 space-y-2.5 border-t border-border pt-4">
            <SummaryRow label="Subtotal" value={money(subtotal)} />
            {discount > 0 && (
              <SummaryRow label={`Promo (${promo})`} value={`−${money(discount)}`} accent />
            )}
            <SummaryRow
              label="Delivery"
              value={
                shippingFee === 0
                  ? "Complimentary"
                  : money(shippingFee)
              }
            />
            <div className="flex items-baseline justify-between gap-3 border-t border-border pt-3">
              <span className="text-[10px] uppercase tracking-[0.16em] text-ink">Total</span>
              <span className="text-[20px] text-ink">{money(total)}</span>
            </div>
            <p className="text-[9px] text-stone">Inclusive of taxes. Charged in PKR.</p>
          </dl>

          <div className="mt-5 space-y-2 border-t border-border pt-4">
            <p className="flex items-center gap-2 text-[10px] text-stone">
              <RefreshCcw className="size-3.5 text-oxblood" strokeWidth={1.4} /> 14-day exchange policy
            </p>
            <p className="flex items-center gap-2 text-[10px] text-stone">
              <Truck className="size-3.5 text-oxblood" strokeWidth={1.4} /> Dispatched within 48 hours
            </p>
            <p className="flex items-center gap-2 text-[10px] text-stone">
              <Lock className="size-3.5 text-oxblood" strokeWidth={1.4} /> Secure, encrypted checkout
            </p>
          </div>
        </aside>
      </form>
    </section>
  );
}
