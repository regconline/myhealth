// Single source of truth for practice details. Update here and every page follows.

export const site = {
  name: "MyHealth Medical Centre & Clinic",
  shortName: "MyHealth",
  group: "Impilo Yami Medical Group (Pty) Ltd",
  tagline: "Your Health. Our Priority.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://myhealth-umber.vercel.app").replace(/\/$/, ""),
  description:
    "MyHealth Medical Centre & Clinic in Pietermaritzburg, led by Dr. Mehmood Badat — general and family medicine, advanced generalist internal medicine, IV drip lounge and emergency medical assistance.",

  address: {
    line1: "219 Hoosen Haffajee / Strannack Streets",
    city: "Pietermaritzburg",
    postalCode: "3201",
    province: "KwaZulu-Natal",
    country: "South Africa",
    countryCode: "ZA",
  },

  phones: [
    { label: "Practice", display: "+27 33 387 3999", tel: "+27333873999" },
    { label: "Practice", display: "+27 33 394 2786", tel: "+27333942786" },
    { label: "Mobile", display: "+27 72 853 8585", tel: "+27728538585" },
  ],

  whatsapp: {
    display: "+27 84 510 6786",
    number: "27845106786",
    message: "Hello MyHealth Medical Centre, I would like to make an enquiry.",
  },

  emails: ["myhealth00088013@gmail.com", "drmbadat@yahoo.com"],

  // Hours are shown with a "to be confirmed" note until the practice confirms them.
  hoursConfirmed: false,
  hours: [
    { days: "Monday – Friday", time: "08:00 – 17:00" },
    { days: "Saturday", time: "08:00 – 12:00" },
    { days: "Sunday & public holidays", time: "Closed" },
  ],

  // Add verified profile URLs here; empty entries are not rendered.
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },

  doctor: {
    name: "Dr. Mehmood Badat",
    mp: "0524077",
    pr: "0088013",
    titles: [
      "Advanced Generalist Internist",
      "Family Practitioner with admitting rights at major private hospitals",
    ],
    // Drop the photograph into /public/images/dr-mehmood-badat.jpg and set this path.
    photo: "" as string,
  },

  // Second practitioner at the practice.
  gp: {
    name: "Dr. Aman Mahdoo",
    title: "General Practitioner",
    qualification: "Bachelor of Medicine and Surgery — Shandong University (2014–2020)",
    experience: "Experience with the South African Department of Health",
    phone: { display: "081 709 0796", tel: "+27817090796" },
    whatsapp: { display: "072 853 8585", number: "27728538585" },
    // Drop the photograph into /public/images/dr-aman-mahdoo.jpg and set this path.
    photo: "" as string,
  },

  navitas: {
    portalUrl: process.env.NEXT_PUBLIC_NAVITAS_PORTAL_URL || "https://www.navitas.co.za/",
    registerUrl: process.env.NEXT_PUBLIC_NAVITAS_REGISTER_URL || "",
    configured: Boolean(process.env.NEXT_PUBLIC_NAVITAS_PORTAL_URL),
  },

  formEmail: process.env.NEXT_PUBLIC_FORM_EMAIL || "myhealth00088013@gmail.com",
} as const;

export const fullAddress = `${site.address.line1}, ${site.address.city}, ${site.address.postalCode}, ${site.address.province}, ${site.address.country}`;

const mapQuery = encodeURIComponent(
  `219 Hoosen Haffajee Street, Pietermaritzburg, 3201, South Africa`
);
export const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

export const whatsappLink = (message: string = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Health Articles" },
  { href: "/contact", label: "Contact" },
];

const px = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const images = {
  hero: px(4266944),
  consult: px(5215016),
  family: px(5998457),
  internal: px(7659565),
  iv: px(3845126),
  emergency: px(8942494),
  ambulance: px(6754159),
  trauma: px(6129681),
  icu: px(6010930),
  travel: px(1815385),
  allied: px(8460125),
  clinic: px(263201),
  bp: px(7108334),
  stethoscope: px(48604),
  checkup: px(5214996),
  talk: px(4266936),
};
