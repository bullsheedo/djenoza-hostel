import Link from "next/link";
import Card from "@/components/ui/Card";

const blogPosts = [
  {
    id: 1,
    title: "Top 10 Hidden Beaches Near Djenoza",
    excerpt: "Discover the secret coastal gems that only locals know about. From secluded coves to pristine stretches of sand.",
    date: "2024-01-10",
    category: "Local Guides",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "A Day in the Life at Our Hostel",
    excerpt: "Experience the magic of a typical day at Djenoza, from sunrise yoga to sunset cocktails on the beach.",
    date: "2024-01-08",
    category: "Hostel Life",
    readTime: "4 min read",
  },
  {
    id: 3,
    title: "Sustainable Travel: How We Do It",
    excerpt: "Learn about our commitment to eco-friendly practices and how you can travel more sustainably.",
    date: "2024-01-05",
    category: "Sustainability",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Best Local Restaurants for Foodies",
    excerpt: "A curated guide to the most delicious eateries in town, from street food to fine dining.",
    date: "2024-01-03",
    category: "Food & Drink",
    readTime: "7 min read",
  },
  {
    id: 5,
    title: "Surf Season: When to Visit",
    excerpt: "Everything you need to know about wave conditions, best spots, and gear rental for your surf adventure.",
    date: "2024-01-01",
    category: "Activities",
    readTime: "5 min read",
  },
  {
    id: 6,
    title: "Meet Our Staff: The Faces Behind Djenoza",
    excerpt: "Get to know the passionate team that makes your stay unforgettable. Their stories, tips, and favorite spots.",
    date: "2023-12-28",
    category: "Hostel Life",
    readTime: "8 min read",
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-balboa py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-6">
            Our Blog
          </h1>
          <p className="text-lg md:text-xl text-black/70 max-w-2xl mx-auto">
            Stories, guides, and insights from the Djenoza community
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Post */}
          <Card variant="balboa" className="mb-12 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="h-64 md:h-auto bg-gradient-to-br from-black/5 to-black/20 flex items-center justify-center">
                <span className="text-black/30">Featured Image</span>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <span className="text-sm text-black/60 mb-2">Featured Post</span>
                <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">
                  {blogPosts[0].title}
                </h2>
                <p className="text-black/70 mb-6">{blogPosts[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-black/60">
                  <span>{blogPosts[0].date}</span>
                  <span>•</span>
                  <span>{blogPosts[0].readTime}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {blogPosts.slice(1).map((post) => (
              <Card key={post.id} variant="white" className="overflow-hidden border border-black/10">
                <div className="h-48 bg-gradient-to-br from-black/5 to-black/15 flex items-center justify-center">
                  <span className="text-black/30 text-sm">Post Image</span>
                </div>
                <div className="p-6">
                  <span className="text-xs bg-balboa text-black px-2 py-1 rounded-full">
                    {post.category}
                  </span>
                  <h3 className="text-lg font-semibold text-black mt-3 mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-black/70 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-black/60">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="px-8 py-3 border border-black text-black rounded-full hover:bg-black hover:text-white transition-colors">
              Load More Posts
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

