export const siteConfig = {
  name: "Saffron Table",
  title: "Saffron Table - Premium North Indian Dining, New Delhi",
  description:
    "Saffron Table is a premium North Indian restaurant in Lodhi Colony, New Delhi. Slow-cooked curries, tandoor classics and royal Mughlai dishes, served in a warm, candle-lit dining room.",
  locale: "en_IN",
  defaultImage: "/og.jpg",
  address: {
    street: "14, Lodhi Colony Market, Lodhi Road",
    locality: "New Delhi",
    postalCode: "110003",
    country: "India",
  },
  phone: "+91 11 4150 2233",
  email: "reservations@saffrontable.in",
  nav: [
    { label: "Menu", href: "/menu" },
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Gallery", href: "/gallery" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "FAQ", href: "/faq" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" }
  ],
  reservation: {
    formAction: "mailto:reservations@saffrontable.in",
    method: "post",
    note: "Reservations are confirmed in the browser instantly; the restaurant calls to reconfirm within 30 minutes during opening hours.",
  },
  hours: {
    serviceDays: "Open every day",
    seatings: "Lunch 12:00-15:30 · Dinner 19:00-23:00",
    closed: "Never - open all days",
    schema: {
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "12:00",
      closes: "23:00",
    },
  },
  restaurant: {
    priceRange: "₹899–₹2,499",
    cuisine: ["North Indian", "Mughlai", "Tandoor"],
  },
  effects: {
    reveal: true,
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/saffrontable" },
    { label: "Facebook", href: "https://www.facebook.com/saffrontable" },
    { label: "Journal", href: "/blog" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
