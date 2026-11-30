import { z } from "zod";

export const checkoutSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  firstName: z.string().min(2, "Enter your first name"),
  lastName: z.string().min(1, "Enter your last name"),
  phone: z.string().min(8, "Enter a valid phone number"),
  address: z.string().min(5, "Enter your street address"),
  apartment: z.string().optional(),
  city: z.string().min(2, "Enter your city"),
  province: z.string().min(2, "Enter your province or state"),
  postalCode: z.string().min(3, "Enter your postal code"),
  country: z.string().min(2, "Select a country"),
  notes: z.string().optional(),
  shipping: z.enum(["standard", "express"]),
  payment: z.enum(["cod", "card", "bank"]),
  cardName: z.string().optional(),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCvc: z.string().optional(),
  terms: z.boolean(),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;

export const stepOneFields = [
  "email",
  "firstName",
  "lastName",
  "phone",
  "address",
  "city",
  "province",
  "postalCode",
  "country",
] as const;

export const shippingOptions = [
  {
    id: "standard" as const,
    title: "Standard delivery",
    detail: "3–5 working days · tracked",
    price: 0,
    note: "Complimentary over PKR 8,000, otherwise PKR 250",
  },
  {
    id: "express" as const,
    title: "Express delivery",
    detail: "1–2 working days · tracked",
    price: 500,
    note: "Priority dispatch from the Karachi studio",
  },
];

export const paymentOptions = [
  {
    id: "cod" as const,
    title: "Cash on delivery",
    detail: "Pay the courier when your order arrives. Available across Pakistan.",
  },
  {
    id: "card" as const,
    title: "Credit / debit card",
    detail: "Visa, Mastercard and American Express. Secure, encrypted checkout.",
  },
  {
    id: "bank" as const,
    title: "Bank transfer",
    detail: "Transfer to our account; details will be emailed after you place the order.",
  },
];
