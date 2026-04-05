import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import SEO from '../components/SEO';

export default function Home() {
  const [featuredItems, setFeaturedItems] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch('/api/menu').then(res => res.json()).then(data => setFeaturedItems(data.slice(0, 3)));
    fetch('/api/testimonials').then(res => res.json()).then(data => setTestimonials(data));
    fetch('/api/events').then(res => res.json()).then(data => setEvents(data.slice(0, 3)));
  }, []);

  return (
    <div className="w-full">
      <SEO title="Home" description="Welcome to Lily Cafe, a trendy and instagrammable spot for coffee, pastries, and good vibes." />
      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden bg-surface">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse' }}
            src="https://picsum.photos/seed/cafehero/1920/1080"
            alt="Lily Cafe Interior"
            className="w-full h-full object-cover opacity-40 dark:opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-serif font-bold text-foreground leading-tight mb-6"
            >
              Where Every Sip <br />
              <span className="text-primary italic">Tells a Story</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-foreground/80 mb-10 max-w-lg"
            >
              Experience the perfect blend of artisanal coffee, seasonal delights, and a trendy atmosphere designed for your everyday moments.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/menu"
                className="px-8 py-4 bg-primary text-primary-foreground rounded-full font-medium hover:bg-primary/90 hover:scale-105 transition-all shadow-lg shadow-primary/20"
              >
                View Menu
              </Link>
              <Link
                to="/reservations"
                className="px-8 py-4 bg-transparent border-2 border-primary text-primary rounded-full font-medium hover:bg-primary/5 hover:scale-105 transition-all"
              >
                Book a Table
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-serif font-bold text-foreground mb-4"
            >
              Signature Delights
            </motion.h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Handcrafted with love, our signature items are the heart of Lily.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {featuredItems.map((item: any, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-surface rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image_url || `https://picsum.photos/seed/${item.id}/400/300`}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium text-primary">
                    ${item.price.toFixed(2)}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-serif font-bold mb-2">{item.name}</h3>
                  <p className="text-foreground/70 text-sm line-clamp-2">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/menu" className="inline-flex items-center gap-2 text-primary font-medium hover:underline underline-offset-4">
              Explore Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-surface relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-4">
              What They Say
            </h2>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Stories from our beloved community.
            </p>
          </div>

          <div className="flex overflow-x-auto pb-8 gap-6 snap-x snap-mandatory hide-scrollbar">
            {testimonials.map((testimonial: any, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="min-w-[300px] md:min-w-[400px] bg-background p-8 rounded-2xl shadow-sm snap-center"
              >
                <div className="flex items-center gap-4 mb-6">
                  <img
                    src={testimonial.avatar_url || `https://picsum.photos/seed/user${testimonial.id}/100/100`}
                    alt={testimonial.customer_name}
                    className="w-12 h-12 rounded-full object-cover"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div>
                    <h4 className="font-serif font-bold">{testimonial.customer_name}</h4>
                    <div className="flex text-yellow-400 text-sm">
                      ★★★★★
                    </div>
                  </div>
                </div>
                <p className="text-foreground/80 italic">"{testimonial.quote}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Events Teaser */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-serif font-bold text-foreground mb-4">
                Upcoming Events
              </h2>
              <p className="text-foreground/70">Join us for special moments.</p>
            </div>
            <Link to="/about" className="hidden md:inline-flex text-primary hover:underline underline-offset-4">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event: any, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative rounded-2xl overflow-hidden aspect-[4/5]"
              >
                <img
                  src={event.image_url || `https://picsum.photos/seed/event${event.id}/400/500`}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-6 text-white">
                  <div className="text-primary font-medium text-sm mb-2">{new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</div>
                  <h3 className="text-2xl font-serif font-bold mb-2">{event.title}</h3>
                  <p className="text-white/80 text-sm line-clamp-2">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
