import { seedProducts } from "@/data/seedProducts";

// In-memory runtime cache for product operations
// Products are persisted directly in MongoDB when available
let globalProducts = [...seedProducts];

export function getMemoryProducts(category = "All") {
  if (!category || category === "All") {
    return globalProducts;
  }
  return globalProducts.filter((p) => p.category === category);
}

export function setMemoryProducts(productsList) {
  globalProducts = Array.isArray(productsList) ? [...productsList] : [];
  return globalProducts;
}

export function addMemoryProduct(productData) {
  const newProduct = {
    _id: `prod_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    id: productData.slug || `sodagar-product-${Date.now()}`,
    slug: productData.slug || `product-${Date.now()}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...productData,
  };
  globalProducts = [newProduct, ...globalProducts];
  return newProduct;
}

export function updateMemoryProduct(idOrSlug, updates) {
  const index = globalProducts.findIndex(
    (p) => p._id === idOrSlug || p.id === idOrSlug || p.slug === idOrSlug
  );
  if (index !== -1) {
    globalProducts[index] = {
      ...globalProducts[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    return globalProducts[index];
  }
  return null;
}

export function deleteMemoryProduct(idOrSlug) {
  const initialLength = globalProducts.length;
  globalProducts = globalProducts.filter(
    (p) => p._id !== idOrSlug && p.id !== idOrSlug && p.slug !== idOrSlug
  );
  return globalProducts.length < initialLength;
}

export function resetMemoryProducts() {
  globalProducts = [...seedProducts];
  return globalProducts;
}

export function getProductBySlugOrId(slugOrId) {
  if (!slugOrId) return null;
  return (
    globalProducts.find(
      (p) => p.slug === slugOrId || p._id === slugOrId || p.id === slugOrId
    ) || null
  );
}
