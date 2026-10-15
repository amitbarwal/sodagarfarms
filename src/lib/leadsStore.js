// In-memory runtime cache for leads
// Order leads are persisted directly in MongoDB

let globalLeads = [];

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
