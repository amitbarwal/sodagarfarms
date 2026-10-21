// In-memory runtime cache for FAQs
// Backed by MongoDB when database is active

let globalFaqs = [
  {
    id: "faq_1",
    question: "Where are the Sodagar Farms apiaries located and how do you harvest?",
    answer: "Our apiaries are nomadic! We follow the seasonal blossoming flora across Haryana, Punjab, and the pristine Shivalik foothills of Himachal and Kashmir. We never feed our bees commercial sugar syrups or artificial invert syrups, allowing them to forage naturally on living nectar.",
    category: "Beekeeping & Origin",
    order: 1,
    isActive: true,
  },
  {
    id: "faq_2",
    question: "What is Laboratory Testing and how does it guarantee purity?",
    answer: "Every single harvest reserve undergoes independent accredited laboratory testing. These comprehensive analytical tests profile the honey to detect synthetic adulterants (like C4 corn syrup, rice syrup, beet syrup) and verify true botanical floral authenticity.",
    category: "Purity & Quality",
    order: 2,
    isActive: true,
  },
  {
    id: "faq_3",
    question: "Why does raw unpasteurized honey crystallize?",
    answer: "Crystallization is natural proof of genuine, raw, unheated honey! Because raw honey retains untouched pollen grains and natural fructose-to-glucose balance, it forms smooth crystals over time or in colder weather. Commercial syrup adulterated honeys remain unnaturally liquid indefinitely.",
    category: "Storage & Care",
    order: 3,
    isActive: true,
  },
  {
    id: "faq_4",
    question: "Do you ship across India? What are delivery timelines?",
    answer: "Yes, we ship nationwide across India using insured glass-safe express courier partners. Orders are dispatched within 24 hours from our packaging facility and typically reach metro cities in 2-4 business days and other regions in 4-6 business days.",
    category: "Orders & Shipping",
    order: 4,
    isActive: true,
  },
  {
    id: "faq_5",
    question: "What temperature is your honey extracted at?",
    answer: "We cold-extract our honey below natural hive temperatures (< 40°C). Conventional industrial honey is heated to high temperatures to prevent crystallization, which destroys living diastase and invertase enzymes. Sodagar honey is living honey.",
    category: "Purity & Quality",
    order: 5,
    isActive: true,
  },
  {
    id: "faq_6",
    question: "Can I order custom hampers or bulk quantities for gifting?",
    answer: "Yes! We curate bespoke raw honeycomb boxes, wooden gift crates, and custom labeled jars for weddings, corporate gifting, and festivals. You can submit an enquiry directly via our website contact form or WhatsApp.",
    category: "Orders & Shipping",
    order: 6,
    isActive: true,
  },
];

export function getMemoryFaqs() {
  return globalFaqs;
}

export function addMemoryFaq(faq) {
  const newFaq = {
    id: `faq_${Date.now()}`,
    order: globalFaqs.length + 1,
    isActive: true,
    ...faq,
  };
  globalFaqs = [...globalFaqs, newFaq];
  return newFaq;
}

export function updateMemoryFaq(id, updates) {
  const index = globalFaqs.findIndex((f) => f.id === id || f._id === id);
  if (index !== -1) {
    globalFaqs[index] = { ...globalFaqs[index], ...updates };
    return globalFaqs[index];
  }
  return null;
}

export function deleteMemoryFaq(id) {
  const initLength = globalFaqs.length;
  globalFaqs = globalFaqs.filter((f) => f.id !== id && f._id !== id);
  return globalFaqs.length < initLength;
}
