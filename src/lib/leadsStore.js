// Global in-memory storage fallback for order request leads
// Ensures lead capturing and admin panel management works seamlessly
// even before MongoDB credentials are configured.

let globalLeads = [
  {
    _id: "lead_demo_1",
    customerName: "Vikram Malhotra",
    phone: "9876543210",
    productName: "Sodagar Raw Wildflower Honey",
    variantWeight: "500g",
    price: 649,
    status: "New",
    notes: "Customer interested in bulk purchase for Diwali gifting.",
    source: "Website Order Request",
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
  },
  {
    _id: "lead_demo_2",
    customerName: "Ayesha Sen",
    phone: "9812345678",
    productName: "Artisanal Raw Acacia Blossom Honey",
    variantWeight: "1kg",
    price: 1399,
    status: "Contacted",
    notes: "Spoke on phone. Delivery address shared for Delhi NCR.",
    source: "Website Order Request",
    createdAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
  },
  {
    _id: "lead_demo_3",
    customerName: "Rajeev Sharma",
    phone: "9711223344",
    productName: "100% Virgin Raw Honeycomb Slice",
    variantWeight: "700g Master Comb",
    price: 1599,
    status: "Completed",
    notes: "Dispatched via Express Courier. Tracking ID shared.",
    source: "Website Order Request",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  },
];

export function getMemoryLeads() {
  return globalLeads;
}

export function addMemoryLead(leadData) {
  const newLead = {
    _id: `lead_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    ...leadData,
    status: leadData.status || "New",
    createdAt: new Date().toISOString(),
  };
  globalLeads = [newLead, ...globalLeads];
  return newLead;
}

export function updateMemoryLead(id, updates) {
  const index = globalLeads.findIndex((l) => l._id === id);
  if (index !== -1) {
    globalLeads[index] = { ...globalLeads[index], ...updates, updatedAt: new Date().toISOString() };
    return globalLeads[index];
  }
  return null;
}

export function deleteMemoryLead(id) {
  const initialLength = globalLeads.length;
  globalLeads = globalLeads.filter((l) => l._id !== id);
  return globalLeads.length < initialLength;
}
