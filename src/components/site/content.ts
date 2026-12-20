// Everything a visitor reads that the restaurant still has to confirm lives here.
// Values marked "placeholder" are shown as-is until the real details are supplied.

export const brand = {
  name: "Charco",
  tagline: "Flame grilled chicken",
  slogan: "Big Flavour. Real Fire. Charco.",
  city: "Downtown",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Specialities", href: "#specialities" },
  { label: "Contact", href: "#contact" },
] as const;

/**
 * The restaurant's WhatsApp number in international format, digits only (e.g. "9198…").
 * Empty until the real number is supplied — never invent one.
 */
export const whatsappNumber = "";

/** ORDER NOW opens a WhatsApp chat once the number is set; until then it leads to the contact section. */
export const orderHref = whatsappNumber
  ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`Hi ${brand.name}, I'd like to place an order.`)}`
  : "#contact";
export const orderIsExternal = orderHref.startsWith("http");

export const dishes = [
  {
    id: "mandi",
    name: "Chicken Mandi",
    description: "Flame-grilled chicken resting on a bed of fragrant, slow-spiced rice.",
  },
  {
    id: "wrap",
    name: "Chicken Wrap",
    description: "Charred chicken, crisp greens and creamy sauce, rolled warm and tight.",
  },
  {
    id: "shawarma",
    name: "Chicken Shawarma",
    description: "Stacked, fire-roasted and carved to order, straight from the spit.",
  },
] as const;

// Placeholders: replace with real customer reviews.
export const testimonials = [
  {
    name: "Customer name",
    detail: "Add a detail, e.g. regular since…",
    text: "Review text goes here. Paste a real customer's words in this space.",
  },
  {
    name: "Customer name",
    detail: "Add a detail",
    text: "Second review goes here. Keep it short — two or three sentences read best.",
  },
  {
    name: "Customer name",
    detail: "Add a detail",
    text: "Third review goes here. Add as many as you like and visitors can step through them.",
  },
] as const;

// Placeholder story copy: replace with the restaurant's own words.
export const about = {
  paragraphs: [
    "[Placeholder] Tell the Charco story here — how it started, who is behind the grill and what flame-grilled chicken means to you.",
    "[Placeholder] Use this second paragraph for what makes your kitchen different: the marinade, the fire, the way every order is prepared.",
  ],
  pillars: [
    { title: "Real fire", text: "[Placeholder] One line about how you grill." },
    { title: "Bold flavour", text: "[Placeholder] One line about your marinades." },
    { title: "Community", text: "[Placeholder] One line about your city and your people." },
  ],
} as const;

// Placeholders: replace with the restaurant's real details.
export const contact = [
  { key: "location", label: "Location", value: "Add your address" },
  { key: "phone", label: "Phone", value: "Add your phone number" },
  { key: "whatsapp", label: "WhatsApp", value: "Add your WhatsApp number" },
  { key: "social", label: "Social", value: "Add your social media links" },
  { key: "hours", label: "Opening hours", value: "Add your opening hours" },
] as const;
