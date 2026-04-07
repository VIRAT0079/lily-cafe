import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Search, Moon, Sun, Loader2 } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{menu: any[], blog: any[], events: any[]}>({ menu: [], blog: [], events: [] });
  const [isSearching, setIsSearching] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen || isSearchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, isSearchOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.trim()) {
        setIsSearching(true);
        try {
          const res = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
          if (res.ok) {
            setSearchResults(await res.json());
          }
        } finally {
          setIsSearching(false);
        }
      } else {
        setSearchResults({ menu: [], blog: [], events: [] });
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
    setSearchResults({ menu: [], blog: [], events: [] });
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Reservations', path: '/reservations' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-background/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <span className="text-2xl font-serif font-bold text-primary group-hover:scale-105 transition-transform">
                Lily
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-primary relative group ${
                    location.pathname === link.path ? 'text-primary' : 'text-foreground/80'
                  }`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 w-full h-0.5 bg-primary transform origin-left transition-transform duration-300 ${
                      location.pathname === link.path ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsSearchOpen(true)}
                className="p-2 text-foreground/80 hover:text-primary transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 text-foreground/80 hover:text-primary transition-colors"
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              {/* Mobile Menu Toggle */}
              <button
                className="md:hidden p-2 text-foreground/80 hover:text-primary transition-colors relative z-50"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-background md:hidden pt-24 px-6"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-2xl font-serif transition-colors ${
                    location.pathname === link.path ? 'text-primary' : 'text-foreground'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex flex-col"
          >
            <div className="max-w-4xl w-full mx-auto p-6 flex-1 flex flex-col">
              <div className="flex justify-end mb-8">
                <button onClick={closeSearch} className="p-2 text-foreground/60 hover:text-foreground transition-colors bg-surface rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="relative mb-12">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 text-primary/50" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search menu, blog, events..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-b-2 border-primary/20 text-3xl md:text-5xl font-serif font-light py-4 pl-16 pr-4 focus:outline-none focus:border-primary transition-colors placeholder:text-foreground/20"
                />
                {isSearching && (
                  <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 text-primary animate-spin" />
                )}
              </div>

              <div className="flex-1 overflow-y-auto pb-12 custom-scrollbar">
                {searchQuery.trim() && !isSearching && 
                 searchResults.menu.length === 0 && 
                 searchResults.blog.length === 0 && 
                 searchResults.events.length === 0 && (
                  <div className="text-center text-foreground/50 text-lg mt-12">
                    No results found for "{searchQuery}"
                  </div>
                )}

                <div className="space-y-12">
                  {searchResults.menu.length > 0 && (
                    <section>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Menu Items</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {searchResults.menu.map(item => (
                          <div 
                            key={item.id} 
                            onClick={() => { closeSearch(); navigate('/menu'); }}
                            className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors cursor-pointer group"
                          >
                            <img src={item.image_url || `https://picsum.photos/seed/menu${item.id}/100/100`} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                            <div>
                              <h4 className="font-serif font-medium text-lg group-hover:text-primary transition-colors">{item.name}</h4>
                              <p className="text-sm text-foreground/60 line-clamp-1">{item.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {searchResults.blog.length > 0 && (
                    <section>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Blog Posts</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {searchResults.blog.map(post => (
                          <div 
                            key={post.id} 
                            onClick={() => { closeSearch(); navigate(`/blog/${post.slug}`); }}
                            className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors cursor-pointer group"
                          >
                            <img src={post.cover_image || `https://picsum.photos/seed/blog${post.id}/100/100`} alt={post.title} className="w-16 h-16 rounded-lg object-cover" />
                            <div>
                              <h4 className="font-serif font-medium text-lg group-hover:text-primary transition-colors">{post.title}</h4>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {searchResults.events.length > 0 && (
                    <section>
                      <h3 className="text-sm font-bold uppercase tracking-widest text-primary mb-6">Events</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {searchResults.events.map(event => (
                          <div 
                            key={event.id} 
                            onClick={() => { closeSearch(); navigate('/'); }}
                            className="flex items-center gap-4 p-4 rounded-xl hover:bg-surface transition-colors cursor-pointer group"
                          >
                            <img src={event.image_url || `https://picsum.photos/seed/event${event.id}/100/100`} alt={event.title} className="w-16 h-16 rounded-lg object-cover" />
                            <div>
                              <h4 className="font-serif font-medium text-lg group-hover:text-primary transition-colors">{event.title}</h4>
                              <p className="text-sm text-foreground/60 line-clamp-1">{event.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
