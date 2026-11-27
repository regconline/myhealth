import { images } from "./site";

export type Service = {
  slug: string;
  title: string;
  short: string;
  image: string;
  imageAlt: string;
  icon:
    | "stethoscope"
    | "users"
    | "droplet"
    | "activity"
    | "siren"
    | "plane"
    | "heart-pulse"
    | "monitor"
    | "globe"
    | "sparkles";
  body: string[];
  points: string[];
  cta: string;
  note?: string;
};

export const services: Service[] = [
  {
    slug: "general-consultations",
    title: "General Medical Consultations",
    short: "Unhurried consultations for acute illness, check-ups and ongoing health concerns.",
    image: images.consult,
    imageAlt: "Doctor listening to a patient's heart with a stethoscope during a consultation",
    icon: "stethoscope",
    body: [
      "A general consultation is the starting point for most health concerns. Dr. Badat takes a full history, examines you and explains the findings in plain language so that you understand your options.",
      "Where further investigation is needed, appropriate tests or referrals are arranged and the results are followed up with you.",
    ],
    points: [
      "Assessment of acute illness such as infections, fevers and injuries",
      "Routine check-ups and screening discussions",
      "Medical certificates where clinically appropriate",
      "Referral and follow-up coordination",
    ],
    cta: "Book a consultation",
  },
  {
    slug: "family-medicine",
    title: "Family Medicine & Primary Healthcare",
    short: "Continuous, whole-family care from one practice that knows your history.",
    image: images.family,
    imageAlt: "Doctor examining a young child with a stethoscope during a family check-up",
    icon: "users",
    body: [
      "Family medicine is about continuity. Seeing the same practice over time means your history, medication and preferences are known — which makes each visit more efficient and more personal.",
      "The practice cares for patients across all ages and supports the ongoing management of long-term conditions alongside everyday healthcare needs.",
    ],
    points: [
      "Care for children, adults and older patients",
      "Management of chronic conditions such as hypertension and diabetes",
      "Preventive care and lifestyle guidance",
      "Coordination with specialists and hospitals when required",
    ],
    cta: "Enquire about family care",
  },
  {
    slug: "iv-drip-lounge",
    title: "IV Drip Lounge & Wellness Therapy",
    short: "Doctor-assessed intravenous therapy in a calm, comfortable lounge setting.",
    image: images.iv,
    imageAlt: "Patient's hand with an intravenous line and pulse oximeter in a clinical setting",
    icon: "droplet",
    body: [
      "The IV Drip Lounge offers intravenous fluid and wellness therapy in a relaxed, supervised environment. Every patient is assessed first so that therapy is only given where it is clinically suitable and safe.",
      "IV therapy is not a substitute for a balanced diet, adequate hydration or treatment of an underlying condition. Your doctor will discuss whether it is appropriate for you, along with any risks.",
    ],
    points: [
      "Medical assessment before any drip is administered",
      "Administered and monitored by trained clinical staff",
      "Comfortable lounge seating",
      "Clear discussion of suitability, risks and alternatives",
    ],
    cta: "Ask about the IV Drip Lounge",
    note: "Suitability is determined by the treating doctor after assessment.",
  },
  {
    slug: "internal-medicine",
    title: "Advanced Generalist Internal Medicine",
    short: "Assessment of complex and multi-system adult medical conditions.",
    image: images.internal,
    imageAlt: "Doctor measuring a patient's blood pressure during an internal medicine consultation",
    icon: "activity",
    body: [
      "As an Advanced Generalist Internist, Dr. Badat assesses adult patients whose conditions involve more than one body system, or whose symptoms have not yet been explained.",
      "This broad approach helps bring complex care together — reviewing medication, coordinating investigations and working with specialists where needed.",
    ],
    points: [
      "Assessment of complex or unexplained symptoms",
      "Patients living with several chronic conditions",
      "Medication review",
      "Hospital admission at major private hospitals when required",
    ],
    cta: "Enquire about an assessment",
  },
  {
    slug: "emergency-assistance",
    title: "Emergency Medical Assistance",
    short: "Prompt assessment and stabilisation, with onward referral when needed.",
    image: images.emergency,
    imageAlt: "Two paramedics standing beside an emergency ambulance",
    icon: "siren",
    body: [
      "The practice provides medical assistance for urgent conditions during operating hours, including assessment, initial stabilisation and arranging transfer to hospital where that is the safest option.",
      "In a life-threatening emergency, do not wait — call an ambulance immediately on 10177, or 112 from a mobile phone.",
    ],
    points: [
      "Urgent assessment during practice hours",
      "Initial stabilisation",
      "Coordination of hospital transfer and admission",
      "Liaison with ambulance services",
    ],
    cta: "Call the practice",
    note: "For life-threatening emergencies call 10177 or 112 immediately.",
  },
  {
    slug: "ambulance-aero-medical",
    title: "Advanced Ambulance & Aero-Medical Services",
    short: "Access to road and air medical transport for patients who need to be moved safely.",
    image: images.ambulance,
    imageAlt: "Stretcher and medical equipment inside an ambulance",
    icon: "plane",
    body: [
      "When a patient needs to be transferred between facilities or over long distances, the practice can assist in arranging advanced road ambulance or aero-medical transport.",
      "Contact the practice to discuss the patient's condition, the destination and the level of care required during transport.",
    ],
    points: [
      "Inter-facility transfer coordination",
      "Road ambulance and air medical transport options",
      "Clinical handover between treating teams",
      "Guidance on documentation and medical aid authorisation",
    ],
    cta: "Enquire about transport",
  },
  {
    slug: "trauma-critical-care",
    title: "Advanced Trauma & Critical Care",
    short: "Experienced care for seriously ill and injured patients.",
    image: images.trauma,
    imageAlt: "Doctor attending to a patient in a hospital bed",
    icon: "heart-pulse",
    body: [
      "Seriously injured or critically ill patients need rapid, structured assessment and close monitoring. The practice provides trauma and critical care support and works with hospital teams to ensure continuity.",
      "If someone has been seriously injured, call 10177 or 112 first.",
    ],
    points: [
      "Structured assessment of injured patients",
      "Stabilisation and monitoring",
      "Admission and handover to hospital teams",
      "Follow-up after discharge",
    ],
    cta: "Contact the practice",
  },
  {
    slug: "icu-life-support",
    title: "ICU Life Support",
    short: "Support for patients who require intensive-care level monitoring and treatment.",
    image: images.icu,
    imageAlt: "Patient in a hospital bed receiving intravenous treatment",
    icon: "monitor",
    body: [
      "Some patients need life-support and intensive monitoring that can only be provided in a hospital intensive care unit. Through admitting rights at major private hospitals, Dr. Badat can be involved in arranging and supporting this level of care.",
      "Families are kept informed and supported throughout the admission.",
    ],
    points: [
      "Admission to private hospital intensive care units",
      "Coordination with ICU and specialist teams",
      "Communication with family members",
      "Planning for step-down care and discharge",
    ],
    cta: "Speak to the practice",
  },
  {
    slug: "omca-overseas-care",
    title: "Overseas Medical Care Assistance – OMCA South Africa",
    short: "Guidance for patients exploring advanced and affordable healthcare abroad.",
    image: images.travel,
    imageAlt: "View of an aeroplane wing from a passenger window",
    icon: "globe",
    body: [
      "OMCA South Africa assists patients who are looking for more advanced or more affordable healthcare outside South Africa.",
      "The practice helps you understand the process, prepares the medical information the receiving facility will need and supports continuity of care when you return home.",
    ],
    points: [
      "Initial consultation to understand your needs",
      "Preparation of medical records and referral letters",
      "Guidance on travel and fitness-to-fly considerations",
      "Follow-up care on your return",
    ],
    cta: "Enquire about OMCA",
  },
  {
    slug: "allied-wellness",
    title: "Allied Healthcare & Wellness Services",
    short: "Additional health and wellness services as confirmed by the practice.",
    image: images.allied,
    imageAlt: "Doctor checking a patient's vital signs",
    icon: "sparkles",
    body: [
      "MyHealth works with allied healthcare professionals to support the wider health and wellbeing of its patients.",
      "The range of allied and wellness services available can change. Please contact the practice to confirm what is currently offered before booking.",
    ],
    points: [
      "Wellness and preventive health support",
      "Referral to allied health professionals",
      "Services confirmed directly with the practice",
    ],
    cta: "Ask what's available",
  },
];

export const featuredSlugs = [
  "general-consultations",
  "family-medicine",
  "internal-medicine",
  "omca-overseas-care",
  "ambulance-aero-medical",
  "trauma-critical-care",
];
