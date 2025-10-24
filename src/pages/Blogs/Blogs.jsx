// import { useState } from 'react';
// import './Blogs.css';
// import BlogCard from '../../components/Blogs/blog-card.jsx';
// import { Search, ExternalLink, Calendar, Clock, User, BookOpen, TrendingUp, Award } from 'lucide-react';
// 
// export default function Blogs() {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('all');
// 
//   const blogs = [
//     {
//       name: "Shrey Jaiswal",
//       title: "Guide to Open Source: From Origins to Epic Collaborations",
//       image: "https://miro.medium.com/v2/resize:fit:1400/1*JMs1kkt8mTdoZWv8zFYwcg.jpeg",
//       redirect: "https://medium.com/@acm_63296/your-complete-guide-to-open-source-from-origins-to-epic-collaborations-beecccf9c2bf",
//       date: "October 7, 2024",
//       time: "4 min read",
//       category: "Open Source",
//       excerpt: "Dive deep into the world of open source development, from understanding its origins to mastering collaborative workflows that drive innovation.",
//       featured: true
//     },
//     {
//       name: "Kavya Goswami",
//       title: "Zero Trust Security: The Future of Cyber Defense",
//       image: "https://miro.medium.com/v2/resize:fit:1400/1*ohTByr8xxhjtRE9_X_dehA.jpeg",
//       redirect: "https://medium.com/@acm_63296/the-key-to-keeping-your-data-truly-safe-unlocking-the-zero-trust-security-model-d2fdecc5b2ee",
//       date: "January 22, 2025",
//       time: "3 min read",
//       category: "Security",
//       excerpt: "Explore how Zero Trust architecture is revolutionizing cybersecurity by implementing 'never trust, always verify' principles in modern organizations.",
//       featured: false
//     },
//     {
//       name: "Purvanshu Dhariwal",
//       title: "How UX Design Drives Engagement and Success",
//       image: "https://miro.medium.com/v2/resize:fit:1400/0*VaHp-hvhPbxgX9_s.png",
//       redirect: "https://medium.com/@acm_63296/why-ux-design-is-all-about-understanding-the-human-mind-7a598898629f",
//       date: "January 29, 2025",
//       time: "4 min read",
//       category: "Design",
//       excerpt: "Understand the psychology behind user experience design and how it directly impacts user engagement, satisfaction, and business success.",
//       featured: true
//     },
//   ];
// 
//   const categories = ['all', 'Open Source', 'Security', 'Design', 'Development'];
// 
//   const filteredBlogs = blogs.filter(blog => {
//     const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          blog.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                          blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
//     const matchesCategory = selectedCategory === 'all' || blog.category === selectedCategory;
//     return matchesSearch && matchesCategory;
//   });
// 
//   return (
//     <>
//       {/* Hero Section */}
//       <header className="relative">
//         <HeroSection />
//       </header>
// 
//       {/* Main Container */}
//       <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
//         
//         {/* Featured Blog Carousel */}
//         <section className="mt-16 mb-20">
//           <div className="text-center mb-12">
//             <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
//               <BookOpen className="w-4 h-4" />
//               Featured Articles
//             </div>
//             <h2 className="text-3xl font-bold text-slate-900">Latest Insights</h2>
//           </div>
//           <BlogCard blogs={blogs.filter(blog => blog.featured)} />
//         </section>
// 
//         {/* Search and Filter Section */}
//         <section className="mb-12">
//           <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
//             {/* Search */}
//             <div className="relative flex-1 max-w-md">
//               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
//               <input
//                 type="text"
//                 placeholder="Search articles, authors, topics..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 bg-white shadow-lg focus:border-slate-400 focus:ring-4 focus:ring-slate-100 focus:outline-none transition-all duration-200 placeholder:text-slate-400"
//               />
//             </div>
// 
//             {/* Category Filter */}
//             <div className="flex gap-2 flex-wrap">
//               {categories.map(category => (
//                 <button
//                   key={category}
//                   onClick={() => setSelectedCategory(category)}
//                   className={`px-4 py-2 rounded-xl font-medium text-sm transition-all duration-200 ${
//                     selectedCategory === category
//                       ? 'bg-slate-900 text-white shadow-lg'
//                       : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300'
//                   }`}
//                 >
//                   {category === 'all' ? 'All Categories' : category}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </section>
// 
//         {/* Blog Articles Header */}
//         <section className="text-center mb-12">
//           <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
//             Knowledge Hub
//           </h2>
//           <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
//             Explore insights from our community of developers, designers, and tech enthusiasts
//           </p>
//         </section>
// 
//         {/* Blog Grid */}
//         <main className="mb-20">
//           {filteredBlogs.length > 0 ? (
//             <div className="blogs-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//               {filteredBlogs.map((blog, index) => (
//                 <div key={index} className="blog-card-animate">
//                   <ProfessionalBlogCard blog={blog} />
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <div className="text-center py-16">
//               <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
//               <h3 className="text-xl font-semibold text-slate-700 mb-2">No articles found</h3>
//               <p className="text-slate-500">Try adjusting your search terms or category filter</p>
//             </div>
//           )}
//         </main>
// 
//         {/* About Section */}
//         <aside className="mb-24">
//           <AboutBlogs />
//         </aside>
//       </div>
//     </>
//   );
// }
// 
// /* Hero Section */
// function HeroSection() {
//   return (
//     <section className="relative overflow-hidden bg-slate-900 mx-6 sm:mx-10 lg:mx-12 mt-6 rounded-3xl">
//       {/* Animated background */}
//       <div className="absolute inset-0">
//         <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(59,130,246,0.05)_50%,transparent_75%)] animate-pulse" />
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(59,130,246,0.1),transparent_50%)]" />
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(99,102,241,0.1),transparent_50%)]" />
//       </div>
// 
//       <div className="relative z-10 px-8 py-16 md:py-24">
//         <div className="text-center max-w-4xl mx-auto">
//           <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-white/90 font-medium border border-white/20 mb-8">
//             <BookOpen className="w-4 h-4" />
//             Tech Insights & Stories
//           </div>
//           
//           <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
//             Learn, Grow,
//             <span className="block text-blue-300">Innovate</span>
//           </h1>
//           
//           <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
//             Discover cutting-edge insights, tutorials, and stories from our community of 
//             developers, designers, and tech enthusiasts.
//           </p>
// 
//           {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
//             <MetricCard icon={BookOpen} value="50+" label="Articles" />
//             <MetricCard icon={User} value="25+" label="Authors" />
//             <MetricCard icon={TrendingUp} value="10K+" label="Readers" />
//             <MetricCard icon={Award} value="Tech" label="Excellence" />
//           </div> */}
//         </div>
//       </div>
//     </section>
//   );
// }
// 
// function MetricCard({ icon: Icon, value, label }) {
//   return (
//     <div className="group bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1">
//       <Icon className="w-8 h-8 text-blue-300 mb-3 mx-auto" />
//       <div className="text-2xl md:text-3xl font-bold text-white mb-1">{value}</div>
//       <div className="text-sm text-white/70 font-medium">{label}</div>
//     </div>
//   );
// }
// 
// /* Professional Blog Card */
// function ProfessionalBlogCard({ blog }) {
//   const formatDate = (dateStr) => {
//     const date = new Date(dateStr);
//     return date.toLocaleDateString('en-US', { 
//       year: 'numeric', 
//       month: 'short', 
//       day: 'numeric' 
//     });
//   };
// 
//   return (
//     <article className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-[520px] flex flex-col">
//       {/* Image Section */}
//       <div className="relative h-48 overflow-hidden">
//         <img
//           src={blog.image}
//           alt={blog.title}
//           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
//           onError={(e) => {
//             e.target.src = "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=600&fit=crop&auto=format";
//           }}
//         />
//         <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
//         
//         {/* Category badge */}
//         <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-md">
//           <span className="text-xs font-bold text-slate-900">{blog.category}</span>
//         </div>
// 
//         {/* External link indicator */}
//         <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-2 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//           <ExternalLink className="w-4 h-4 text-slate-700" />
//         </div>
//       </div>
// 
//       {/* Content Section */}
//       <div className="p-6 flex-1 flex flex-col">
//         {/* Author and date */}
//         <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
//           <div className="flex items-center gap-1">
//             <User className="w-4 h-4" />
//             <span className="font-medium">{blog.name}</span>
//           </div>
//           <div className="flex items-center gap-1">
//             <Calendar className="w-4 h-4" />
//             <span>{formatDate(blog.date)}</span>
//           </div>
//           <div className="flex items-center gap-1">
//             <Clock className="w-4 h-4" />
//             <span>{blog.time}</span>
//           </div>
//         </div>
//         
//         {/* Title */}
//         <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors duration-200">
//           {blog.title}
//         </h3>
//         
//         {/* Excerpt */}
//         <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
//           {blog.excerpt}
//         </p>
// 
//         {/* Read More Button */}
//         <button
//           onClick={() => window.open(blog.redirect, '_blank')}
//           className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 focus:ring-4 focus:ring-slate-200 active:scale-[0.98]"
//         >
//           Read Article
//           <ExternalLink className="w-4 h-4" />
//         </button>
//       </div>
//     </article>
//   );
// }
// 
// /* About Blogs Section */
// function AboutBlogs() {
//   return (
//     <section className="relative bg-slate-50 rounded-3xl p-8 md:p-12 overflow-hidden">
//       {/* Background pattern */}
//       <div className="absolute inset-0 opacity-5">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.3),transparent_50%)]" />
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(99,102,241,0.3),transparent_50%)]" />
//       </div>
// 
//       <div className="relative z-10">
//         <div className="text-center mb-12">
//           <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
//             Why Read ACM BMU Blogs?
//           </h2>
//           <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
//             Our blog is a platform where students, faculty, and industry experts share 
//             knowledge, insights, and experiences in technology and innovation.
//           </p>
//         </div>
// 
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
//           <FeatureCard 
//             icon={BookOpen}
//             title="In-Depth Tutorials"
//             description="Step-by-step guides and tutorials covering latest technologies and frameworks."
//           />
//           <FeatureCard 
//             icon={TrendingUp}
//             title="Industry Insights"
//             description="Expert opinions and analysis on current trends in technology and software development."
//           />
//           <FeatureCard 
//             icon={User}
//             title="Community Stories"
//             description="Personal experiences, journeys, and lessons learned from our community members."
//           />
//           <FeatureCard 
//             icon={Award}
//             title="Best Practices"
//             description="Learn industry best practices and proven methodologies from experienced developers."
//           />
//         </div>
// 
//         <div className="text-center">
//           <button 
//             onClick={() => window.open('https://medium.com/@acm_63296', '_blank')}
//             className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl focus:ring-4 focus:ring-slate-200 active:scale-[0.98]"
//           >
//             Visit Our Medium
//             <ExternalLink className="w-5 h-5" />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }
// 
// function FeatureCard({ icon: Icon, title, description }) {
//   return (
//     <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
//       <div className="bg-slate-100 group-hover:bg-slate-200 rounded-xl w-12 h-12 flex items-center justify-center mb-4 transition-colors duration-300">
//         <Icon className="w-6 h-6 text-slate-700" />
//       </div>
//       <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
//       <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
//     </div>
//   );
// }
// 
// 
// 
import { useState, useEffect } from 'react';
import './Blogs.css';
import BlogCard from '../../components/Blogs/blog-card.jsx';
import { Search, ExternalLink, Calendar, Clock, User, BookOpen, TrendingUp, Award } from 'lucide-react';
// import { supabase } from '../../../../Duality/dualityFrontend/src/supabaseClient'

export default function Blogs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBlogs() {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('blogs')
          .select('*')
          .order('publishing_date', { ascending: false });

        if (error) throw error;

        const formattedBlogs = (data || []).map(blog => {
          // Safe tags handling - check if tags exists and is string before splitting
          let category = "Uncategorized";
          if (blog.tags && typeof blog.tags === 'string' && blog.tags.trim()) {
            try {
              category = blog.tags.split(',').map(t => t.trim())[0] || "Uncategorized";
            } catch (e) {
              category = "Uncategorized";
            }
          } else if (blog.tags && Array.isArray(blog.tags) && blog.tags.length > 0) {
            category = blog.tags[0] || "Uncategorized";
          }

          return {
            name: blog.author || "Anonymous Author",
            title: blog.title || "Untitled Blog",
            image: blog.image || "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=600&fit=crop&auto=format",
            redirect: blog.link || "#",
            date: blog.publishing_date ? new Date(blog.publishing_date).toLocaleDateString('en-US', { 
              month: 'long', 
              day: 'numeric', 
              year: 'numeric' 
            }) : "Unknown Date",
            time: `${blog.time_of_read || 3} min read`,
            category: category,
            excerpt: blog.description || "Explore the latest insights and stories from our community.",
            featured: blog.featured || true
          };
        });

        setBlogs(formattedBlogs);
      } catch (error) {
        console.error('Error fetching blogs:', error);
        setBlogs([]);
      } finally {
        setLoading(false);
      }
    }

    fetchBlogs();
  }, []);

  const categories = ['all', 'Open Source', 'Security', 'Design', 'Development', 'Uncategorized'];

  const filteredBlogs = blogs.filter(blog => {
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blog.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || blog.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <>
        <header className="relative">
          <HeroSection />
        </header>
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mt-20">
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📖</div>
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Loading blogs...</h3>
            <p className="text-slate-500">Fetching latest articles from our community</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <header className="relative">
        <HeroSection />
      </header>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Featured Blog Carousel */}
        <section className="mt-16 mb-20">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <BookOpen className="w-4 h-4" />
              Featured Articles
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Latest Insights</h2>
          </div>
          <BlogCard blogs={blogs.filter(blog => blog.featured)} />
        </section>

        {/* Search and Filter Section */}
        <section className="mb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Search articles, authors, topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-slate-200 bg-white shadow-lg focus:border-slate-400 focus:ring-4 focus:ring-slate-100 focus:outline-none transition-all duration-200 placeholder:text-slate-400"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 flex-wrap">
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl font-medium text-sm transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-slate-900 text-white shadow-lg'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  {category === 'all' ? 'All Categories' : category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Articles Header */}
        <section className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Knowledge Hub
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Explore insights from our community of developers, designers, and tech enthusiasts
          </p>
        </section>

        {/* Blog Grid */}
        <main className="mb-20">
          {filteredBlogs.length > 0 ? (
            <div className="blogs-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBlogs.map((blog, index) => (
                <div key={`${blog.title}-${index}`} className="blog-card-animate">
                  <ProfessionalBlogCard blog={blog} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-700 mb-2">No articles found</h3>
              <p className="text-slate-500">Try adjusting your search terms or category filter</p>
            </div>
          )}
        </main>

        {/* About Section */}
        <aside className="mb-24">
          <AboutBlogs />
        </aside>
      </div>
    </>
  );
}

/* Hero Section */
function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-900 mx-6 sm:mx-10 lg:mx-12 mt-6 rounded-3xl">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(59,130,246,0.05)_50%,transparent_75%)] animate-pulse" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(59,130,246,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_60%,rgba(99,102,241,0.1),transparent_50%)]" />
      </div>

      <div className="relative z-10 px-8 py-16 md:py-24">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm text-white/90 font-medium border border-white/20 mb-8">
            <BookOpen className="w-4 h-4" />
            Tech Insights & Stories
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Learn, Grow,
            <span className="block text-blue-300">Innovate</span>
          </h1>
          
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Discover cutting-edge insights, tutorials, and stories from our community of 
            developers, designers, and tech enthusiasts.
          </p>
        </div>
      </div>
    </section>
  );
}

/* Professional Blog Card */
function ProfessionalBlogCard({ blog }) {
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  return (
    <article className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 h-[520px] flex flex-col">
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=600&fit=crop&auto=format";
          }}
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Category badge */}
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow-md">
          <span className="text-xs font-bold text-slate-900">{blog.category}</span>
        </div>

        {/* External link indicator */}
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-2 shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <ExternalLink className="w-4 h-4 text-slate-700" />
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Author and date */}
        <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
          <div className="flex items-center gap-1">
            <User className="w-4 h-4" />
            <span className="font-medium">{blog.name}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(blog.date)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{blog.time}</span>
          </div>
        </div>
        
        {/* Title */}
        <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors duration-200">
          {blog.title}
        </h3>
        
        {/* Excerpt */}
        <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-1 line-clamp-3">
          {blog.excerpt}
        </p>

        {/* Read More Button */}
        <button
          onClick={() => window.open(blog.redirect, '_blank')}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 focus:ring-4 focus:ring-slate-200 active:scale-[0.98]"
        >
          Read Article
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}

/* About Blogs Section */
function AboutBlogs() {
  return (
    <section className="relative bg-slate-50 rounded-3xl p-8 md:p-12 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(59,130,246,0.3),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(99,102,241,0.3),transparent_50%)]" />
      </div>

      <div className="relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Why Read ACM BMU Blogs?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Our blog is a platform where students, faculty, and industry experts share 
            knowledge, insights, and experiences in technology and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <FeatureCard 
            icon={BookOpen}
            title="In-Depth Tutorials"
            description="Step-by-step guides and tutorials covering latest technologies and frameworks."
          />
          <FeatureCard 
            icon={TrendingUp}
            title="Industry Insights"
            description="Expert opinions and analysis on current trends in technology and software development."
          />
          <FeatureCard 
            icon={User}
            title="Community Stories"
            description="Personal experiences, journeys, and lessons learned from our community members."
          />
          <FeatureCard 
            icon={Award}
            title="Best Practices"
            description="Learn industry best practices and proven methodologies from experienced developers."
          />
        </div>

        <div className="text-center">
          <button 
            onClick={() => window.open('https://medium.com/@acm_63296', '_blank')}
            className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl focus:ring-4 focus:ring-slate-200 active:scale-[0.98]"
          >
            Visit Our Medium
            <ExternalLink className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-200/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
      <div className="bg-slate-100 group-hover:bg-slate-200 rounded-xl w-12 h-12 flex items-center justify-center mb-4 transition-colors duration-300">
        <Icon className="w-6 h-6 text-slate-700" />
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
    </div>
  );
}