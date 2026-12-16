export const STORE = {
  name: "Premora Living",
  legalName: "Premora Living Decor",
  tagline: "Objects for a home that feels collected",
  city: "Ahmedabad",
  address: ["Premora Living Decor", "Near H3 World", "Ahmedabad, Gujarat"],
  phoneDisplay: "+91 97149 34644",
  phoneHref: "tel:+919714934644",
  whatsappNumber: "919714934644",
  instagram: "https://www.instagram.com/premora_living_decor/",
  instagramHandle: "@premora_living_decor",
  maps: "https://www.google.com/maps/place/premora+living+decor+ahmedabad/data=!4m2!3m1!1s0x395e830ad028f87f:0x932ccda6b91cf457",
  mapsEmbed: "https://www.google.com/maps?q=Premora+Living+Decor+Ahmedabad&output=embed",
} as const;

/** WhatsApp chat with an optional pre-filled message. */
export function whatsappLink(message = "Hello Premora Living, I'd like to know more about your collection.") {
  return `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV = [
  { href: "/collections/", label: "Collections" },
  { href: "/story/", label: "Our Story" },
  { href: "/visit/", label: "Visit the Showroom" },
] as const;

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
export const formatPrice = (n: number) => inr.format(n);
