"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { BookOpen, Clock, Calendar, Sparkles, ArrowRight, X, User } from "lucide-react";

export default function BlogSection() {
  const [blogs, setBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  // Default fallback articles
  const defaultBlogs = [
    {
      id: "blog_1",
      slug: "why-real-raw-honey-crystallizes",
      title: "Why Real Raw Honey Crystallizes: The Natural Science of Living Glucose",
      excerpt: "Many consumers mistakenly assume crystallized honey has gone bad or contains added sugar. In truth, crystallization is the single most definitive proof of pure, unpasteurized honey.",
      category: "Purity & Science",
      author: "Sodagar Farms Apiary Team",
      readTime: "4 min read",
      publishedDate: "October 12, 2026",
      coverImage: "/images/products/himalayan-multi-flora-honey-front.jpg",
      content: `Many consumers in India have grown accustomed to commercial supermarket honey that stays transparent and watery for years. When they purchase genuine raw bee honey and notice fine golden crystals forming at the bottom of the glass jar, they frequently ask: "Has my honey spoiled? Was sugar added?"

The truth is precisely the opposite: Crystallization is the most definitive hallmark of living, pure, unadulterated raw honey.

### The Chemistry of Pure Honey
Natural honey is a supersaturated solution of two natural floral sugars: glucose and fructose. The proportion of these two sugars depends entirely on which blossom the bees visited:
- When honey is raw and unfiltered, it retains microscopic grains of natural pollen, beeswax micro-particles, and natural enzymes.
- These microscopic pollen grains serve as natural "seed crystals" around which glucose molecules bond into crystalline structures.
- Commercial syrup adulterated honey (mixed with C4 cane syrup, rice syrup, or high-fructose corn syrup) remains artificially liquid because synthetic syrups lack native bee pollen and have manipulated carbohydrate ratios.

### How to Reliquify Living Honey
If you prefer a runny consistency, never microwave your honey or expose it to direct boiling heat! Heating honey above 40°C denatures its living diastase and invertase enzymes.
Instead, simply place your glass jar in a warm water bath below 40°C for 15-20 minutes. The fine crystals will gently dissolve, leaving the bio-active enzymes completely untouched.`,
    },
    {
      id: "blog_2",
      slug: "nomadic-beekeeping-following-wild-nectar-flow",
      title: "Nomadic Beekeeping in Haryana & Shivalik: Following the Wild Nectar Flow",
      excerpt: "Our wooden beehives journey hundreds of kilometres across seasons following flowering flushes, from Autumn Jujube orchards to high-altitude Himalayan mountain herbs.",
      category: "Apiary Life",
      author: "Nomad Beekeeper Master",
      readTime: "5 min read",
      publishedDate: "September 28, 2026",
      coverImage: "/images/products/indian-rosewood-honey-front.jpg",
      content: `At Sodagar Farms, we believe true artisanal honey cannot be produced on an industrial stationary factory farm. Real bees thrive when they are migratory.

### What is Nomadic Beekeeping?
Nomadic beekeeping is the ancient art of moving wooden bee boxes in harmony with nature's blooming calendar:
1. **Autumn Harvest (Fatehabad, Haryana)**: When Indian Jujube (Ber) trees erupt in delicate white flowers, our hives forage in native orchards to yield amber Jujube honey rich in immune-boosting flavonoids.
2. **Spring Harvest (Woodlands & Valleys)**: As Indian Rosewood (Sheesham) timber reserves bloom with sweet-scented yellow blossoms, colonies harvest deep woody nectar celebrated for soothing the throat.
3. **Winter Mustard Flush**: Brassica fields yield rapid-crystallizing golden creamed honey with unmatched floral freshness.

Because our bees always forage on living seasonal blossom flushes, we never feed them artificial white sugar water or corn syrup. Every drop is single-origin, traceable, and harvested with utmost reverence for the hive.`,
    },
    {
      id: "blog_3",
      slug: "understanding-nmr-testing-commercial-adulteration",
      title: "Understanding NMR Testing: How to Spot C4 Sugar Adulteration in Honey",
      excerpt: "Why standard laboratory tests fail to detect modern synthetic syrups, and how Nuclear Magnetic Resonance (NMR) spectroscopy protects real beekeepers and health-conscious families.",
      category: "Purity & Testing",
      author: "Quality & Testing Lab",
      readTime: "6 min read",
      publishedDate: "August 15, 2026",
      coverImage: "/images/products/acacia-honey-front.jpg",
      content: `Over the past decade, industrial honey adulteration has become high-tech. Commercial syrup manufacturers engineer custom rice and beet invert syrups designed specifically to fool routine laboratory tests.

### Why Standard Tests Fail
Routine tests look only for basic moisture levels or crude starch residues. Synthetically tailored syrups easily pass these outdated parameters while stripping families of honey's bioactive goodness.

### How NMR Spectroscopy Works
Nuclear Magnetic Resonance (NMR) is the gold standard for global honey profiling:
- It creates a unique molecular "fingerprint" of the sample's organic metabolites.
- It verifies that the botanical sugars match the declared floral origin (e.g. Acacia, Jujube, Rosewood).
- It immediately detects non-bee added syrups, C3/C4 sugar manipulation, and heat damage.

At Sodagar Farms, every harvest batch is tested at independent accredited laboratories to ensure our families receive only raw, therapeutic bee nectar.`,
    },
  ];

  useEffect(() => {
    async function loadBlogs() {
      try {
        const res = await fetch("/api/blogs");
        if (res.ok) {
          const data = await res.json();
          if (data.posts && Array.isArray(data.posts) && data.posts.length > 0) {
            setBlogs(data.posts);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Fallback default
      }
      setBlogs(defaultBlogs);
      setLoading(false);
    }
    loadBlogs();
  }, []);

  return (
    <section id="blog" className="py-20 sm:py-24 bg-[#FAF8F5] relative overflow-hidden border-t border-[#063A23]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#C69214]/30 text-[#8B6407] text-xs font-semibold tracking-widest uppercase shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#C69214]" />
              <span>Apiary Chronicles &amp; Science</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#063A23] tracking-tight">
              From The Beekeeper's Journal
            </h2>

            <p className="text-xs sm:text-sm text-[#4E6558] leading-relaxed">
              Explore the natural sciences of raw honey, our nomadic migrations across Shivalik orchards, and how NMR spectroscopy protects authentic harvest purity.
            </p>
          </div>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.slice(0, 3).map((blog) => {
            const id = blog._id || blog.id || blog.slug;
            return (
              <article
                key={id}
                onClick={() => setSelectedBlog(blog)}
                className="bg-white rounded-3xl overflow-hidden border border-[#063A23]/10 hover:border-[#C69214]/50 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer"
              >
                {/* Cover Image */}
                <div className="relative h-52 w-full overflow-hidden bg-[#FAF8F5]">
                  <Image
                    src={blog.coverImage || "/images/products/himalayan-multi-flora-honey-front.jpg"}
                    alt={blog.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs text-[#063A23] text-[11px] font-bold px-3 py-1 rounded-full shadow-xs border border-[#063A23]/10">
                    {blog.category || "Apiary Insights"}
                  </div>
                </div>

                {/* Article Info */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3 text-[11px] text-[#4E6558]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#C69214]" />
                        {blog.publishedDate || "Recent"}
                      </span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#C69214]" />
                        {blog.readTime || "4 min read"}
                      </span>
                    </div>

                    <h3 className="font-serif font-bold text-lg text-[#063A23] group-hover:text-[#C69214] transition-colors leading-snug line-clamp-2">
                      {blog.title}
                    </h3>

                    <p className="text-xs text-[#4E6558] leading-relaxed line-clamp-3">
                      {blog.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#063A23]/10 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#063A23] flex items-center gap-1 group-hover:text-[#C69214] transition-colors">
                      <span>Read Story</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                    <span className="text-[11px] text-[#4E6558]/70">
                      By {blog.author || "Sodagar Farms"}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>

      {/* Article Reader Modal */}
      {selectedBlog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in overflow-y-auto">
          <div className="bg-[#FAF8F5] rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 text-[#063A23] shadow-2xl relative border border-[#C69214]/40 my-8 max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setSelectedBlog(null)}
              className="absolute top-4 right-4 text-[#4E6558] hover:text-[#063A23] p-1.5 rounded-full hover:bg-white transition-colors cursor-pointer z-10"
              aria-label="Close article"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="space-y-3 pr-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#C69214]/15 text-[#8B6407]">
                  {selectedBlog.category}
                </span>
                <span className="text-xs text-[#4E6558] flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#C69214]" />
                  {selectedBlog.readTime || "4 min read"}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#063A23] leading-tight">
                {selectedBlog.title}
              </h2>

              <div className="flex items-center gap-2 text-xs text-[#4E6558]">
                <User className="w-3.5 h-3.5 text-[#C69214]" />
                <span>Published by <strong>{selectedBlog.author || "Sodagar Farms Apiary Team"}</strong></span>
                <span>&bull;</span>
                <span>{selectedBlog.publishedDate}</span>
              </div>
            </div>

            {/* Cover Image in Modal */}
            {selectedBlog.coverImage && (
              <div className="relative h-60 w-full rounded-2xl overflow-hidden border border-[#063A23]/10">
                <Image
                  src={selectedBlog.coverImage}
                  alt={selectedBlog.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            {/* Content Body */}
            <div className="prose prose-sm max-w-none text-[#2C4236] leading-relaxed space-y-4 text-xs sm:text-sm">
              {selectedBlog.content.split("\n\n").map((para, i) => {
                if (para.startsWith("### ")) {
                  return (
                    <h3 key={i} className="text-base sm:text-lg font-serif font-bold text-[#063A23] pt-2">
                      {para.replace("### ", "")}
                    </h3>
                  );
                }
                if (para.startsWith("- ") || para.startsWith("1. ")) {
                  const items = para.split("\n");
                  return (
                    <ul key={i} className="list-disc pl-5 space-y-1.5 my-2">
                      {items.map((item, idx) => (
                        <li key={idx}>
                          {item.replace(/^[-\d\.]+\s*/, "")}
                        </li>
                      ))}
                    </ul>
                  );
                }
                return <p key={i}>{para}</p>;
              })}
            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-[#063A23]/10 flex items-center justify-between">
              <button
                type="button"
                onClick={() => setSelectedBlog(null)}
                className="px-5 py-2.5 rounded-xl bg-white border border-[#063A23]/15 text-[#063A23] hover:border-[#C69214] text-xs font-semibold cursor-pointer shadow-xs"
              >
                Close Article
              </button>

              <Link
                href="/products"
                onClick={() => setSelectedBlog(null)}
                className="px-5 py-2.5 rounded-xl btn-gold text-xs font-bold uppercase tracking-wider shadow-sm cursor-pointer"
              >
                Shop Pure Honey
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
