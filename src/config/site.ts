/**
 * Single source of truth for all business details.
 * NOTE: Contact numbers, timings and prices below are PLACEHOLDERS —
 * replace them with the real values before going live.
 */

export const site = {
  name: "The Fitness Castle",
  address: "Thana Rd, Tarakeswar, West Bengal",
  shortAddress: "Thana Rd, Tarakeswar",

  // Placeholder contact details
  whatsapp: "919876543210", // digits only, with country code (91)
  whatsappDisplay: "+91 98765 43210",
  phone: "+919876543210",
  instagram: "thefitnesscastle.tkw",

  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Fitness+Castle+Thana+Rd+Tarakeswar",

  hours: {
    morning: "5:30 AM – 10:00 AM",
    evening: "4:00 PM – 9:30 PM",
    sunday: "6:00 AM – 10:00 AM (Morning only)",
    holidays: "Closed on major festivals — announced on Instagram",
  },

  admissionFee: 500,
  personalTrainingAddon: 2500,
} as const;

export type Plan = {
  name: string;
  duration: string;
  price: number;
  perMonth: string;
  popular?: boolean;
  features: string[];
};

export const plans: Plan[] = [
  {
    name: "Monthly",
    duration: "1 Month",
    price: 800,
    perMonth: "₹800 / month",
    features: [
      "Full gym floor access",
      "Morning or evening shift",
      "Power racks & free weights",
      "Cardio zone",
      "Locker access",
    ],
  },
  {
    name: "Quarterly",
    duration: "3 Months",
    price: 2100,
    perMonth: "₹700 / month",
    popular: true,
    features: [
      "Everything in Monthly",
      "Turf & heavy bag conditioning",
      "Starter workout plan",
      "Monthly body measurements",
      "Basic diet guidance",
    ],
  },
  {
    name: "Annual",
    duration: "12 Months",
    price: 7200,
    perMonth: "₹600 / month",
    features: [
      "Everything in Quarterly",
      "Admission fee waived",
      "Quarterly progress reviews",
      "Custom diet chart",
      "2 free personal training sessions",
    ],
  },
];

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function inr(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

/** Unsplash imagery — swap with real gym photos any time. */
export const images = {
  hero: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1400&q=80",
  strength:
    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=75",
  conditioning:
    "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=900&q=75",
  coaching:
    "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=900&q=75",
  manifesto:
    "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=2000&q=75",
  location:
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=75",
  og: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&h=630&q=80",
};
