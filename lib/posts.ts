import { images } from "./site";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "callout"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO
  image: string;
  imageAlt: string;
  content: Block[];
};

export const posts: Post[] = [
  {
    slug: "understanding-high-blood-pressure",
    title: "Understanding High Blood Pressure: The Silent Condition",
    excerpt:
      "Hypertension often has no symptoms at all. Here is what the numbers mean, why regular checks matter and what you can do.",
    category: "Chronic Conditions",
    date: "2026-11-20",
    image: images.bp,
    imageAlt: "Doctor checking a patient's blood pressure in a clinic",
    content: [
      { type: "p", text: "High blood pressure (hypertension) is one of the most common chronic conditions in South Africa. Because it usually causes no symptoms, many people only find out they have it during a routine check — or after a complication such as a stroke or heart attack." },
      { type: "h2", text: "What do the numbers mean?" },
      { type: "p", text: "A blood pressure reading has two numbers. The top (systolic) number is the pressure when your heart beats; the bottom (diastolic) number is the pressure between beats. A reading consistently at or above 140/90 mmHg in the clinic is generally considered high, although your doctor will interpret your readings in the context of your overall health." },
      { type: "h2", text: "Why it matters" },
      { type: "p", text: "Over time, raised pressure strains the heart, blood vessels, kidneys and eyes. Controlling it lowers the risk of these complications." },
      { type: "h2", text: "Practical steps" },
      { type: "ul", items: ["Have your blood pressure checked at least once a year, more often if advised", "Reduce added salt and highly processed foods", "Stay physically active most days of the week", "Limit alcohol and avoid smoking", "Take prescribed medication exactly as directed and do not stop it without speaking to your doctor"] },
      { type: "callout", text: "Sudden severe headache, chest pain, weakness on one side of the body or difficulty speaking need emergency care. Call 10177 or 112." },
    ],
  },
  {
    slug: "when-to-see-a-doctor-or-go-to-emergency",
    title: "Doctor's Rooms or Emergency Unit? How to Decide",
    excerpt:
      "Knowing where to go when you feel unwell saves time and can save lives. A simple guide to common situations.",
    category: "Emergencies",
    date: "2026-11-12",
    image: images.emergency,
    imageAlt: "Paramedics beside an ambulance ready to respond",
    content: [
      { type: "p", text: "Not every illness needs an emergency unit, and not every illness can wait for an appointment. This guide is general information only — if you are unsure, phone the practice or emergency services for advice." },
      { type: "h2", text: "Call 10177 or 112 immediately for" },
      { type: "ul", items: ["Chest pain or pressure, especially with sweating or shortness of breath", "Signs of stroke: face drooping, arm weakness, slurred speech", "Severe difficulty breathing", "Heavy bleeding that will not stop", "Loss of consciousness, seizures or major injuries"] },
      { type: "h2", text: "Book a same-day consultation for" },
      { type: "ul", items: ["Fever, cough or sore throat that is not improving", "Urinary symptoms", "Minor injuries and sprains", "Worsening of a known chronic condition that is not an emergency"] },
      { type: "h2", text: "Plan a routine visit for" },
      { type: "ul", items: ["Chronic medication reviews", "Annual check-ups and screening", "Medical forms and follow-up of test results"] },
      { type: "callout", text: "Keep emergency numbers and your medical aid details somewhere easy to find, and make sure family members know about your medical conditions and medication." },
    ],
  },
  {
    slug: "iv-drip-therapy-what-to-know",
    title: "IV Drip Therapy: What to Know Before You Book",
    excerpt:
      "IV wellness therapy has become popular. Here is a balanced look at what it involves, who it may suit and why assessment matters.",
    category: "Wellness",
    date: "2026-11-05",
    image: images.iv,
    imageAlt: "Patient receiving intravenous therapy with a pulse oximeter on the finger",
    content: [
      { type: "p", text: "Intravenous (IV) therapy delivers fluids, and sometimes vitamins or minerals, directly into a vein. In hospitals it is a routine treatment for dehydration and many medical conditions. In recent years it has also become available as a wellness service." },
      { type: "h2", text: "Assessment comes first" },
      { type: "p", text: "Because IV therapy bypasses the body's normal digestive processes, it is a medical procedure. A doctor should review your health, current medication and any conditions — such as heart or kidney disease — that could make IV fluids unsuitable." },
      { type: "h2", text: "Keep expectations realistic" },
      { type: "p", text: "For most healthy people, a balanced diet and drinking enough water meet the body's needs. IV therapy is not a cure for disease and should not replace treatment of an underlying condition." },
      { type: "h2", text: "Questions to ask" },
      { type: "ul", items: ["Is a doctor assessing me before the drip?", "What exactly is in the drip, and why?", "What are the possible side effects?", "Who will monitor me during the treatment?"] },
      { type: "callout", text: "At MyHealth, every IV Drip Lounge patient is assessed by a doctor first. If therapy is not suitable for you, we will explain why." },
    ],
  },
  {
    slug: "travelling-abroad-for-medical-treatment",
    title: "Travelling Abroad for Medical Treatment: A Planning Checklist",
    excerpt:
      "Considering treatment outside South Africa? Careful planning protects your health before, during and after the journey.",
    category: "Travel Health",
    date: "2026-10-28",
    image: images.travel,
    imageAlt: "View of an aeroplane wing through a cabin window",
    content: [
      { type: "p", text: "Some patients look abroad for procedures that are more accessible or more affordable. Good preparation makes the process safer and helps ensure your care continues smoothly once you return." },
      { type: "h2", text: "Before you go" },
      { type: "ul", items: ["Discuss the planned treatment with your doctor at home", "Gather your medical records, recent test results and a medication list", "Check the qualifications and accreditation of the receiving facility", "Understand the full costs, including follow-up and complications", "Ask whether you are fit to fly, before and after the procedure"] },
      { type: "h2", text: "While you are away" },
      { type: "p", text: "Keep copies of all documentation, discharge summaries and prescriptions. Allow enough recovery time before travelling home." },
      { type: "h2", text: "When you return" },
      { type: "p", text: "Book a follow-up visit so your doctor can review your recovery and update your records." },
      { type: "callout", text: "OMCA South Africa, offered through MyHealth, helps patients plan for overseas care and continue their care at home." },
    ],
  },
  {
    slug: "managing-type-2-diabetes-day-to-day",
    title: "Living Well with Type 2 Diabetes",
    excerpt:
      "Small, consistent habits make a real difference. Practical guidance on monitoring, medication and regular reviews.",
    category: "Chronic Conditions",
    date: "2026-10-15",
    image: images.checkup,
    imageAlt: "Doctor using a stethoscope during a routine check-up",
    content: [
      { type: "p", text: "Type 2 diabetes affects how the body uses glucose. With the right support, many people live full and active lives. Management is a partnership between you and your healthcare team." },
      { type: "h2", text: "Everyday habits" },
      { type: "ul", items: ["Follow a balanced eating plan with regular meals", "Be physically active as advised by your doctor", "Monitor your glucose if you have been asked to", "Take medication consistently", "Check your feet daily for cuts or sores"] },
      { type: "h2", text: "Regular reviews" },
      { type: "p", text: "Routine visits allow your doctor to check blood tests such as HbA1c, kidney function and cholesterol, examine your feet and arrange eye screening." },
      { type: "callout", text: "Very high or very low glucose readings with confusion, drowsiness or vomiting need urgent medical attention." },
    ],
  },
  {
    slug: "why-annual-check-ups-matter",
    title: "Why an Annual Check-Up Is Worth Your Time",
    excerpt:
      "Feeling well is not the same as being well. What a yearly check-up covers and why it helps catch problems early.",
    category: "Preventive Care",
    date: "2026-10-02",
    image: images.talk,
    imageAlt: "Doctor and patient talking during a consultation in a modern clinic",
    content: [
      { type: "p", text: "Many common conditions — including high blood pressure, raised cholesterol and early diabetes — develop quietly. A yearly check-up gives you and your doctor a chance to pick them up early, when they are easier to manage." },
      { type: "h2", text: "What a check-up may include" },
      { type: "ul", items: ["Blood pressure, weight and general examination", "Discussion of family history and lifestyle", "Blood tests where appropriate", "Age-appropriate screening, such as cervical, breast or prostate screening discussions", "Vaccination review"] },
      { type: "h2", text: "Come prepared" },
      { type: "p", text: "Bring a list of your medication and supplements, any questions you have, and your medical aid details." },
      { type: "callout", text: "Check-ups are also a good time to update your contact and next-of-kin details with the practice." },
    ],
  },
];

export const categories = Array.from(new Set(posts.map((p) => p.category)));

export function readingTime(post: Post) {
  const words = post.content
    .map((b) => (b.type === "ul" ? b.items.join(" ") : b.text))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-ZA", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
