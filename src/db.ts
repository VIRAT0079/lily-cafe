// @ts-nocheck - replaced with Supabase
import { createClient } from '@supabase/supabase-js';
export default createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
/*
import bcrypt from 'bcryptjs';
import path from 'path';
import fs from 'fs';

const dbPath = path.join(process.cwd(), 'lilycafe.db');
const db = new Database(dbPath);

// Initialize database schema
db.exec(`
  CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS menu_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    category TEXT NOT NULL,
    image_url TEXT
  );

  CREATE TABLE IF NOT EXISTS reservations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    guests INTEGER NOT NULL,
    special_requests TEXT,
    status TEXT NOT NULL DEFAULT 'Pending',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS blog_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    content TEXT NOT NULL,
    cover_image TEXT,
    status TEXT NOT NULL DEFAULT 'Draft',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS testimonials (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    quote TEXT NOT NULL,
    avatar_url TEXT,
    display_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT
  );

  CREATE TABLE IF NOT EXISTS contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS team_members (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    bio TEXT,
    image_url TEXT,
    display_order INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS site_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
`);

// Seed default admin user if none exists
const adminCount = db.prepare('SELECT COUNT(*) as count FROM admin_users').get() as { count: number };
if (adminCount.count === 0) {
  // Precomputed hash for default admin password to avoid exposing it in source code
  const hash = '$2b$10$b04OnjJ2M4M919wNMozPSe7ug.w8nbEurF21u4R9nP5rLQaDIr93e';
  db.prepare('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)').run('admin', hash);
}

// Seed site settings if empty
const settingsCount = db.prepare('SELECT COUNT(*) as count FROM site_settings').get() as { count: number };
if (settingsCount.count === 0) {
  const insertSetting = db.prepare('INSERT INTO site_settings (key, value) VALUES (?, ?)');
  insertSetting.run('address', '123 Blossom Avenue\nSpringfield, SP 12345');
  insertSetting.run('phone', '+1 (555) 123-4567');
  insertSetting.run('email', 'hello@lilycafe.com');
  insertSetting.run('hours_mon_fri', '7:00 AM - 8:00 PM');
  insertSetting.run('hours_sat', '8:00 AM - 9:00 PM');
  insertSetting.run('hours_sun', '8:00 AM - 6:00 PM');
  insertSetting.run('social_instagram', 'https://instagram.com/lilycafeofficial');
  insertSetting.run('social_twitter', 'https://x.com/lilycafe');
  insertSetting.run('social_youtube', 'https://youtube.com/@lilycafe');
  insertSetting.run('about_text', 'Where every sip tells a story. A trendy, Instagrammable cafe serving premium coffee and seasonal delights.');
}

// Seed some initial data if empty
const menuCount = db.prepare('SELECT COUNT(*) as count FROM menu_items').get() as { count: number };
if (menuCount.count === 0) {
  const insertMenu = db.prepare('INSERT INTO menu_items (name, description, price, category, image_url) VALUES (?, ?, ?, ?, ?)');
  insertMenu.run('Rose Latte', 'A delicate latte infused with rose syrup and topped with dried petals.', 5.50, 'Coffee & Espresso', 'https://picsum.photos/seed/roselatte/400/300');
  insertMenu.run('Matcha Blossom', 'Premium ceremonial grade matcha with a hint of cherry blossom.', 6.00, 'Seasonal Specials', 'https://picsum.photos/seed/matcha/400/300');
  insertMenu.run('Avocado Toast', 'Smashed avocado on sourdough with chili flakes and microgreens.', 9.50, 'Food', 'https://picsum.photos/seed/avotoast/400/300');
}

const testimonialCount = db.prepare('SELECT COUNT(*) as count FROM testimonials').get() as { count: number };
if (testimonialCount.count === 0) {
  const insertTestimonial = db.prepare('INSERT INTO testimonials (customer_name, quote, avatar_url) VALUES (?, ?, ?)');
  insertTestimonial.run('Sarah Jenkins', 'The most aesthetic cafe I have ever visited. The Rose Latte is to die for!', 'https://picsum.photos/seed/sarah/100/100');
  insertTestimonial.run('Michael Chen', 'Great place to study and work. The wifi is fast and the coffee is excellent.', 'https://picsum.photos/seed/michael/100/100');
}

const teamCount = db.prepare('SELECT COUNT(*) as count FROM team_members').get() as { count: number };
if (teamCount.count === 0) {
  const insertTeam = db.prepare('INSERT INTO team_members (name, role, image_url, display_order) VALUES (?, ?, ?, ?)');
  insertTeam.run('Lily Chen', 'Founder & Head Barista', 'https://picsum.photos/seed/lily/400/400', 1);
  insertTeam.run('Marcus Johnson', 'Pastry Chef', 'https://picsum.photos/seed/marcus/400/400', 2);
  insertTeam.run('Elena Rodriguez', 'Cafe Manager', 'https://picsum.photos/seed/elena/400/400', 3);
}

export default db;
*/
