import React from "react";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductDetailView from "@/components/ProductDetailView";
import connectToDatabase from "@/lib/mongodb";
import Product from "@/models/Product";
import { seedProducts } from "@/data/seedProducts";
import { getProductBySlugOrId, getMemoryProducts } from "@/lib/productsStore";

// Pre-render known product slugs for instant SEO loading
export async function generateStaticParams() {
  try {
    const conn = await connectToDatabase();
    if (conn) {
      const dbProducts = await Product.find({}, { slug: 1 }).lean();
      if (dbProducts && dbProducts.length > 0) {
        return dbProducts.map((p) => ({ slug: p.slug }));
      }
    }
  } catch (err) {
    console.warn("generateStaticParams DB fallback:", err.message);
  }
  return seedProducts.map((p) => ({ slug: p.slug }));
}

async function fetchProduct(slug) {
  let product = null;

  try {
    const conn = await connectToDatabase();
    if (conn) {
      product = await Product.findOne({ slug }).lean();
      if (!product && slug.match(/^[0-9a-fA-F]{24}$/)) {
        product = await Product.findById(slug).lean();
      }
    }
  } catch (err) {
    console.warn("[MongoDB] Failed to query product in page:", err.message);
  }

  if (!product) {
    product = getProductBySlugOrId(slug);
  }

  if (!product) {
    product = seedProducts.find((p) => p.slug === slug || p.id === slug) || null;
  }

  return product ? JSON.parse(JSON.stringify(product)) : null;
}

async function fetchRelatedProducts(currentCategory, currentSlug) {
  let all = [];
  try {
    const conn = await connectToDatabase();
    if (conn) {
      all = await Product.find({ slug: { $ne: currentSlug } })
        .sort({ isBestSeller: -1, createdAt: -1 })
        .lean();
    }
  } catch (err) {
    console.warn("[MongoDB] Other products query error:", err.message);
  }

  if (!all || all.length === 0) {
    all = getMemoryProducts("All").filter((p) => p.slug !== currentSlug);
  }

  if (!all || all.length === 0) {
    all = seedProducts.filter((p) => p.slug !== currentSlug);
  }

  // Same category items first, then other categories
  const sameCat = all.filter((p) => p.category === currentCategory);
  const otherCat = all.filter((p) => p.category !== currentCategory);
  return JSON.parse(JSON.stringify([...sameCat, ...otherCat]));
}

// Next.js dynamic SEO metadata generation
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await fetchProduct(slug);

  if (!product) {
    return {
      title: "Product Not Found | Sodagar Farms",
      description: "The requested artisanal farm harvest could not be found.",
    };
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sodagarfarms.com";
  const canonicalUrl = `${siteUrl}/products/${product.slug}`;
  const metaTitle = `${product.name} — Pure Raw Honey & Artisanal Harvest | Sodagar Farms`;
  const metaDescription =
    product.subtitle ||
    product.shortDescription ||
    `Order 100% pure raw ${product.name} straight from ethical Haryana apiaries. NMR certified, cold-extracted, unpasteurized honey with zero added sugar.`;

  const primaryImage = product.frontImage || product.image || "/images/honey-jar-mockup.png";
  const fullImageUrl = primaryImage.startsWith("http") ? primaryImage : `${siteUrl}${primaryImage}`;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: [
      product.name,
      product.category,
      "pure raw honey",
      "Sodagar Farms",
      "unpasteurized honey",
      "cold extracted honey",
      "NMR tested honey",
      "Haryana honey",
      "Vedic Bilona Cow Ghee",
      "organic farm products",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${product.name} | Sodagar Farms Pure Harvest`,
      description: metaDescription,
      url: canonicalUrl,
      siteName: "Sodagar Farms",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: fullImageUrl,
          width: 800,
          height: 1000,
          alt: `${product.name} - 100% Pure Raw Honey`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Sodagar Farms`,
      description: metaDescription,
      images: [fullImageUrl],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { slug } = await params;
  const product = await fetchProduct(slug);

  if (!product) {
    notFound();
  }

  const related = await fetchRelatedProducts(product.category, product.slug);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://sodagarfarms.com";
  const canonicalUrl = `${siteUrl}/products/${product.slug}`;
  const primaryImage = product.frontImage || product.image;
  const fullImageUrl = primaryImage?.startsWith("http") ? primaryImage : `${siteUrl}${primaryImage}`;

  // JSON-LD Structured Data for Google Rich Results (Product Schema)
  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    image: [fullImageUrl],
    description: product.description || product.subtitle || product.name,
    sku: product.variants?.[0]?.sku || `SF-${product.slug}`,
    brand: {
      "@type": "Brand",
      name: "Sodagar Farms",
    },
    offers: {
      "@type": "Offer",
      url: canonicalUrl,
      priceCurrency: "INR",
      price: product.variants?.[0]?.price || 599,
      priceValidUntil: "2027-12-31",
      itemCondition: "https://schema.org/NewCondition",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Sodagar Farms",
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating || 4.95,
      reviewCount: product.reviewCount || 120,
    },
  };

  // BreadcrumbList Schema for Google Search Hierarchy
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${siteUrl}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.category || "Farm Reserve",
        item: `${siteUrl}/products?category=${encodeURIComponent(product.category || "Honey")}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: product.name,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <div className="flex-1 flex flex-col bg-[#FAF8F5]">
      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <Navbar />

      <main className="flex-1">
        <ProductDetailView product={product} relatedProducts={related} />
      </main>

      <Footer />
    </div>
  );
}
