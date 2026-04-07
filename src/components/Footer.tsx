import { Link } from 'react-router-dom';
import { Instagram, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Footer() {
  const [settings, setSettings] = useState<any>({});

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => setSettings(data))
      .catch(err => console.error('Failed to fetch settings', err));
  }, []);

  return (
    <footer className="bg-surface pt-16 pb-8 border-t border-primary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="text-3xl font-serif font-bold text-primary mb-4 block">
              Lily
            </Link>
            <p className="text-foreground/70 text-sm mb-6">
              {settings.about_text || 'Where every sip tells a story. A trendy, Instagrammable cafe serving premium coffee and seasonal delights.'}
            </p>
            <div className="flex flex-col gap-3">
              {settings.social_instagram && (
                <a href={settings.social_instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors group">
                  <div className="p-2 bg-background rounded-full group-hover:scale-110 transition-transform">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <span className="text-sm">@{settings.social_instagram.split('/').pop()}</span>
                </a>
              )}
              {settings.social_twitter && (
                <a href={settings.social_twitter} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors group">
                  <div className="p-2 bg-background rounded-full group-hover:scale-110 transition-transform">
                    <Twitter className="w-4 h-4" />
                  </div>
                  <span className="text-sm">@{settings.social_twitter.split('/').pop()}</span>
                </a>
              )}
              {settings.social_youtube && (
                <a href={settings.social_youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-foreground/70 hover:text-primary transition-colors group">
                  <div className="p-2 bg-background rounded-full group-hover:scale-110 transition-transform">
                    <Youtube className="w-4 h-4" />
                  </div>
                  <span className="text-sm">@{settings.social_youtube.split('/').pop()}</span>
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/menu" className="text-foreground/70 hover:text-primary transition-colors text-sm">Our Menu</Link></li>
              <li><Link to="/about" className="text-foreground/70 hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link to="/reservations" className="text-foreground/70 hover:text-primary transition-colors text-sm">Book a Table</Link></li>
              <li><Link to="/blog" className="text-foreground/70 hover:text-primary transition-colors text-sm">Blog & Stories</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-foreground/70">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span className="whitespace-pre-line">{settings.address || '123 Blossom Avenue\nSpringfield, SP 12345'}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-foreground/70">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>{settings.phone || '+1 (555) 123-4567'}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-foreground/70">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>{settings.email || 'hello@lilycafe.com'}</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li className="flex justify-between">
                <span>Mon - Fri</span>
                <span>{settings.hours_mon_fri || '7:00 AM - 8:00 PM'}</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday</span>
                <span>{settings.hours_sat || '8:00 AM - 9:00 PM'}</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span>{settings.hours_sun || '8:00 AM - 6:00 PM'}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/60">
            &copy; {new Date().getFullYear()} Lily Cafe. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-foreground/60">
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
