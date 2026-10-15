// In-memory runtime cache for Blog posts
// Backed by MongoDB when database is active

let globalBlogs = [
  {
    id: "blog_1",
    slug: "why-real-raw-honey-crystallizes",
    title: "Why Real Raw Honey Crystallizes: The Natural Science of Living Glucose",
    excerpt: "Many consumers mistakenly assume crystallized honey has gone bad or contains added sugar. In truth, crystallization is the single most definitive proof of pure, unpasteurized honey.",
    category: "Purity & Science",
    author: "Sodagar Farms Apiary Team",
    readTime: "4 min read",
    publishedDate: "October 12, 2026",
    isPublished: true,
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
    isPublished: true,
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
    isPublished: true,
    coverImage: "/images/products/indian-jujube-honey-front.jpg",
    content: `India is witnessing a revolution in consumer food awareness. For decades, mass-market honey was routinely stretched with inverted sugar syrups designed in laboratories to pass basic government tests like Fiehe's test or simple moisture checks.

### The Rise of Designer Syrups
Commercial adulterators began using C4 sugar syrups derived from corn and sugar cane, and even more dangerously, C3 syrups derived from rice that mimicked the exact isotope ratio of natural honey.

### Why NMR Spectroscopy is Unbeatable
Nuclear Magnetic Resonance (NMR) is identical to medical MRI technology. Instead of testing for one or two isolated chemicals:
- NMR scans millions of radiofrequency pulses through the honey sample.
- It maps the entire molecular spectrum and compares it against thousands of global authentic floral honey profiles.
- Any presence of synthetic non-floral sugars, heat manipulation, or chemical filtration is immediately flagged with 99.9% scientific accuracy.

At Sodagar Farms, all our harvest reserves are certified 100% pure raw bee honey. We believe complete transparency is the only way to build trust with families who seek authentic nourishment.`,
  },
];

export function getMemoryBlogs() {
  return globalBlogs;
}

export function addMemoryBlog(post) {
  const newPost = {
    id: `blog_${Date.now()}`,
    slug: post.slug || post.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    publishedDate: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    isPublished: true,
    ...post,
  };
  globalBlogs = [newPost, ...globalBlogs];
  return newPost;
}

export function updateMemoryBlog(id, updates) {
  const index = globalBlogs.findIndex((b) => b.id === id || b._id === id || b.slug === id);
  if (index !== -1) {
    globalBlogs[index] = { ...globalBlogs[index], ...updates };
    return globalBlogs[index];
  }
  return null;
}

export function deleteMemoryBlog(id) {
  const initLength = globalBlogs.length;
  globalBlogs = globalBlogs.filter((b) => b.id !== id && b._id !== id && b.slug !== id);
  return globalBlogs.length < initLength;
}
