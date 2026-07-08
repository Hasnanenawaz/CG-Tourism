export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "Chhattisgarh Travel";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const PACKAGE_CATEGORIES = [
  { value: "family", label: "Family" },
  { value: "honeymoon", label: "Honeymoon" },
  { value: "luxury", label: "Luxury" },
  { value: "adventure", label: "Adventure" },
  { value: "wildlife", label: "Wildlife" },
  { value: "pilgrimage", label: "Pilgrimage" },
  { value: "student", label: "Student" },
  { value: "weekend", label: "Weekend" },
  { value: "corporate", label: "Corporate" },
];

export const BUDGET_RANGES = [
  { label: "Under 5,000", min: 0, max: 5000 },
  { label: "5,000 - 10,000", min: 5000, max: 10000 },
  { label: "10,000 - 20,000", min: 10000, max: 20000 },
  { label: "20,000 - 50,000", min: 20000, max: 50000 },
  { label: "Above 50,000", min: 50000, max: 999999 },
];

export const TRAVEL_MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export const DURATION_OPTIONS = [
  { label: "1-2 days", min: 1, max: 2 },
  { label: "3-4 days", min: 3, max: 4 },
  { label: "5-7 days", min: 5, max: 7 },
  { label: "8+ days", min: 8, max: 99 },
];

export const PRICE_RANGES = ["budget", "mid", "luxury"];

export const INR_FORMAT = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number): string {
  return INR_FORMAT.format(amount);
}
