import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Coffee, CalendarDays, FileText, MessageSquare, LogOut, Star, Calendar, Menu, X, Users, Settings } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { setToken } from '../lib/auth';

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    setToken(null);
    navigate('/admin');
  };

  const navItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Menu', path: '/admin/menu', icon: Coffee },
    { name: 'Reservations', path: '/admin/reservations', icon: CalendarDays },
    { name: 'Blog', path: '/admin/blog', icon: FileText },
    { name: 'Testimonials', path: '/admin/testimonials', icon: Star },
    { name: 'Events', path: '/admin/events', icon: Calendar },
    { name: 'Messages', path: '/admin/messages', icon: MessageSquare },
    { name: 'Team', path: '/admin/team', icon: Users },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen flex bg-surface text-foreground">
      {/* Sidebar (Desktop) */}
      <aside className="w-64 bg-background border-r border-primary/20 flex-col hidden md:flex h-screen sticky top-0">
        <div className="p-6 border-b border-primary/20">
          <h2 className="text-2xl font-serif font-bold text-primary">Lily Admin</h2>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-primary/10 text-primary font-medium'
                    : 'text-foreground/70 hover:bg-primary/5 hover:text-primary'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-primary/20">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-left rounded-lg text-red-500 hover:bg-red-50 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col min-h-screen">
        <header className="bg-background border-b border-primary/20 p-4 flex justify-between items-center md:hidden sticky top-0 z-30">
           <div className="flex items-center gap-4">
             <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 text-foreground/70 hover:text-primary">
               <Menu className="w-6 h-6" />
             </button>
             <h2 className="text-xl font-serif font-bold text-primary">Lily Admin</h2>
           </div>
           <button onClick={handleLogout} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
             <LogOut className="w-5 h-5" />
           </button>
        </header>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/50 md:hidden flex"
            >
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="w-64 bg-background h-full flex flex-col shadow-xl"
              >
                <div className="p-6 border-b border-primary/20 flex justify-between items-center">
                  <h2 className="text-2xl font-serif font-bold text-primary">Lily Admin</h2>
                  <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-foreground/50 hover:text-foreground">
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <nav className="flex-1 p-4 space-y-2 overflow-y-auto custom-scrollbar">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.path;
                    return (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                          isActive
                            ? 'bg-primary/10 text-primary font-medium'
                            : 'text-foreground/70 hover:bg-primary/5 hover:text-primary'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        {item.name}
                      </Link>
                    );
                  })}
                </nav>
              </motion.aside>
              <div className="flex-1" onClick={() => setIsMobileMenuOpen(false)} />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="p-4 md:p-8 flex-1 overflow-x-hidden">
          <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
