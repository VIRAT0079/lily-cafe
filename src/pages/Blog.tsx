import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import SEO from '../components/SEO';

export default function Blog() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('/api/blog')
      .then(res => res.json())
      .then(data => setPosts(data));
  }, []);

  return (
    <div className="min-h-screen bg-background pt-12 pb-24">
      <SEO title="Blog" description="Read the latest news, stories, and coffee tips from Lily Cafe." />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-serif font-bold text-foreground mb-6"
          >
            Stories & Brews
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-foreground/70 max-w-2xl mx-auto"
          >
            Dive into the world of coffee, our latest creations, and community highlights.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post: any, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group bg-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <Link to={`/blog/${post.slug}`} className="block relative h-64 overflow-hidden">
                <img
                  src={post.cover_image || `https://picsum.photos/seed/blog${post.id}/600/400`}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </Link>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-primary text-sm font-medium mb-3">
                  {format(new Date(post.created_at), 'MMMM d, yyyy')}
                </div>
                <Link to={`/blog/${post.slug}`} className="block group-hover:text-primary transition-colors">
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                </Link>
                <p className="text-foreground/70 text-sm flex-1 line-clamp-3">
                  {post.content.replace(/<[^>]+>/g, '')}
                </p>
                <div className="mt-6 pt-4 border-t border-primary/10 flex justify-between items-center">
                  <span className="text-xs uppercase tracking-wider text-foreground/50 font-medium">
                    {Math.ceil(post.content.length / 1000)} min read
                  </span>
                  <Link to={`/blog/${post.slug}`} className="text-primary text-sm font-medium hover:underline">
                    Read More →
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {posts.length === 0 && (
          <div className="text-center py-20 text-foreground/50">
            No stories published yet. Check back soon!
          </div>
        )}
      </div>
    </div>
  );
}
