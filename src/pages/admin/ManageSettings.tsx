import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save } from 'lucide-react';
import { getToken } from '../../lib/auth';

export default function ManageSettings() {
  const [settings, setSettings] = useState({
    address: '',
    phone: '',
    email: '',
    hours_mon_fri: '',
    hours_sat: '',
    hours_sun: '',
    social_instagram: '',
    social_twitter: '',
    social_youtube: '',
    about_text: ''
  });
  const [status, setStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(data => setSettings(data))
      .catch(err => console.error('Failed to fetch settings', err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('saving');
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getToken()}`
        },
        body: JSON.stringify(settings)
      });
      if (res.ok) {
        setStatus('success');
        setTimeout(() => setStatus('idle'), 3000);
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-serif font-bold text-primary">Site Settings</h1>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-background rounded-xl shadow-sm border border-primary/10 p-6"
      >
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Contact Information */}
          <div>
            <h2 className="text-xl font-serif font-bold mb-4">Contact Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-foreground/80 mb-2">Address</label>
                <textarea
                  name="address"
                  value={settings.address}
                  onChange={handleChange}
                  rows={2}
                  className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  value={settings.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={settings.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div>
            <h2 className="text-xl font-serif font-bold mb-4">Opening Hours</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Monday - Friday</label>
                <input
                  type="text"
                  name="hours_mon_fri"
                  value={settings.hours_mon_fri}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Saturday</label>
                <input
                  type="text"
                  name="hours_sat"
                  value={settings.hours_sat}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Sunday</label>
                <input
                  type="text"
                  name="hours_sun"
                  value={settings.hours_sun}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h2 className="text-xl font-serif font-bold mb-4">Social Links</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Instagram URL</label>
                <input
                  type="url"
                  name="social_instagram"
                  value={settings.social_instagram}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">X (Twitter) URL</label>
                <input
                  type="url"
                  name="social_twitter"
                  value={settings.social_twitter}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">YouTube URL</label>
                <input
                  type="url"
                  name="social_youtube"
                  value={settings.social_youtube}
                  onChange={handleChange}
                  className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>
            </div>
          </div>

          {/* About Text */}
          <div>
            <h2 className="text-xl font-serif font-bold mb-4">Footer About Text</h2>
            <div>
              <textarea
                name="about_text"
                value={settings.about_text}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 rounded-lg border border-primary/20 bg-surface focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>

          {status === 'success' && (
            <div className="p-4 bg-green-50 text-green-700 rounded-lg">
              Settings saved successfully!
            </div>
          )}

          {status === 'error' && (
            <div className="p-4 bg-red-50 text-red-700 rounded-lg">
              Failed to save settings. Please try again.
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={status === 'saving'}
              className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              {status === 'saving' ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
