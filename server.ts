import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import db from './src/db.ts';
import nodemailer from 'nodemailer';

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is not set. Refusing to start.');
}

// Setup nodemailer transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.ethereal.email',
  port: parseInt(process.env.SMTP_PORT || '587'),
  auth: {
    user: process.env.SMTP_USER || 'ethereal.user@ethereal.email',
    pass: process.env.SMTP_PASS || 'ethereal_pass',
  },
});

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@lilycafe.com';

const sendNotificationEmail = async (subject: string, text: string) => {
  try {
    if (process.env.NODE_ENV === 'production' && !process.env.SMTP_HOST) {
      console.log('Email notifications disabled: SMTP_HOST not set');
      return;
    }
    await transporter.sendMail({
      from: '"Lily Cafe System" <noreply@lilycafe.com>',
      to: ADMIN_EMAIL,
      subject,
      text,
    });
    console.log(`Notification email sent: ${subject}`);
  } catch (error) {
    console.error('Failed to send notification email:', error);
  }
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- API Routes ---

  // Auth Middleware
  const authenticateToken = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.sendStatus(403);
      (req as any).user = user;
      next();
    });
  };

  // Admin Login
  app.post('/api/admin/login', (req, res) => {
    const { username, password } = req.body;
    const user = db.prepare('SELECT * FROM admin_users WHERE username = ?').get(username) as any;

    if (user && bcrypt.compareSync(password, user.password_hash)) {
      const token = jwt.sign({ id: user.id, username: user.username }, JWT_SECRET, { expiresIn: '24h' });
      res.json({ token });
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  });

  // Public API
  app.get('/api/settings', (req, res) => {
    const settings = db.prepare('SELECT * FROM site_settings').all() as any[];
    const settingsObj = settings.reduce((acc, curr) => {
      acc[curr.key] = curr.value;
      return acc;
    }, {});
    res.json(settingsObj);
  });

  app.get('/api/search', (req, res) => {
    const q = req.query.q as string;
    if (!q) return res.json({ menu: [], blog: [], events: [] });
    
    const searchPattern = `%${q}%`;
    
    const menu = db.prepare('SELECT * FROM menu_items WHERE name LIKE ? OR description LIKE ?').all(searchPattern, searchPattern);
    const blog = db.prepare('SELECT * FROM blog_posts WHERE status = "Published" AND (title LIKE ? OR content LIKE ?)').all(searchPattern, searchPattern);
    const events = db.prepare('SELECT * FROM events WHERE title LIKE ? OR description LIKE ?').all(searchPattern, searchPattern);
    
    res.json({ menu, blog, events });
  });

  app.get('/api/menu', (req, res) => {
    const items = db.prepare('SELECT * FROM menu_items').all();
    res.json(items);
  });

  app.get('/api/testimonials', (req, res) => {
    const items = db.prepare('SELECT * FROM testimonials ORDER BY display_order ASC').all();
    res.json(items);
  });

  app.get('/api/events', (req, res) => {
    const items = db.prepare('SELECT * FROM events ORDER BY date ASC').all();
    res.json(items);
  });

  app.get('/api/team', (req, res) => {
    const items = db.prepare('SELECT * FROM team_members ORDER BY display_order ASC').all();
    res.json(items);
  });

  app.get('/api/blog', (req, res) => {
    const items = db.prepare("SELECT * FROM blog_posts WHERE status = 'Published' ORDER BY created_at DESC").all();
    res.json(items);
  });

  app.get('/api/blog/:slug', (req, res) => {
    const post = db.prepare("SELECT * FROM blog_posts WHERE slug = ? AND status = 'Published'").get(req.params.slug);
    if (post) res.json(post);
    else res.status(404).json({ error: 'Not found' });
  });

  app.post('/api/reservations', (req, res) => {
    const { name, phone, date, time, guests, special_requests } = req.body;
    try {
      const info = db.prepare('INSERT INTO reservations (name, phone, date, time, guests, special_requests) VALUES (?, ?, ?, ?, ?, ?)')
        .run(name, phone, date, time, guests, special_requests);
      
      // Send notification
      sendNotificationEmail(
        'New Reservation Request - Lily Cafe',
        `You have a new reservation request:\n\nName: ${name}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}\nGuests: ${guests}\nSpecial Requests: ${special_requests || 'None'}`
      );

      res.json({ id: info.lastInsertRowid, status: 'Pending' });
    } catch (err) {
      res.status(500).json({ error: 'Failed to create reservation' });
    }
  });

  app.post('/api/contact', (req, res) => {
    const { name, email, phone, message } = req.body;
    try {
      const info = db.prepare('INSERT INTO contact_messages (name, email, phone, message) VALUES (?, ?, ?, ?)')
        .run(name, email, phone, message);
      
      // Send notification
      sendNotificationEmail(
        'New Contact Message - Lily Cafe',
        `You have a new contact message:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nMessage:\n${message}`
      );

      res.json({ id: info.lastInsertRowid });
    } catch (err) {
      res.status(500).json({ error: 'Failed to send message' });
    }
  });

  // Admin API (Protected)
  app.put('/api/admin/settings', authenticateToken, (req, res) => {
    const settings = req.body;
    const updateStmt = db.prepare('UPDATE site_settings SET value = ? WHERE key = ?');
    
    db.transaction(() => {
      for (const [key, value] of Object.entries(settings)) {
        updateStmt.run(value, key);
      }
    })();
    
    res.json({ success: true });
  });

  app.get('/api/admin/stats', authenticateToken, (req, res) => {
    const reservations = db.prepare('SELECT status, COUNT(*) as count FROM reservations GROUP BY status').all();
    const menuItems = db.prepare('SELECT COUNT(*) as count FROM menu_items').get();
    const blogPosts = db.prepare('SELECT COUNT(*) as count FROM blog_posts').get();
    const unreadMessages = db.prepare('SELECT COUNT(*) as count FROM contact_messages WHERE is_read = 0').get();
    res.json({ reservations, menuItems, blogPosts, unreadMessages });
  });

  // Menu Admin
  app.post('/api/admin/menu', authenticateToken, (req, res) => {
    const { name, description, price, category, image_url } = req.body;
    const info = db.prepare('INSERT INTO menu_items (name, description, price, category, image_url) VALUES (?, ?, ?, ?, ?)').run(name, description, price, category, image_url);
    res.json({ id: info.lastInsertRowid });
  });
  app.put('/api/admin/menu/:id', authenticateToken, (req, res) => {
    const { name, description, price, category, image_url } = req.body;
    db.prepare('UPDATE menu_items SET name=?, description=?, price=?, category=?, image_url=? WHERE id=?').run(name, description, price, category, image_url, req.params.id);
    res.json({ success: true });
  });
  app.delete('/api/admin/menu/:id', authenticateToken, (req, res) => {
    db.prepare('DELETE FROM menu_items WHERE id=?').run(req.params.id);
    res.json({ success: true });
  });

  // Reservations Admin
  app.get('/api/admin/reservations', authenticateToken, (req, res) => {
    res.json(db.prepare('SELECT * FROM reservations ORDER BY created_at DESC').all());
  });
  app.put('/api/admin/reservations/:id/status', authenticateToken, (req, res) => {
    db.prepare('UPDATE reservations SET status=? WHERE id=?').run(req.body.status, req.params.id);
    res.json({ success: true });
  });
  app.delete('/api/admin/reservations/:id', authenticateToken, (req, res) => {
    db.prepare('DELETE FROM reservations WHERE id=?').run(req.params.id);
    res.json({ success: true });
  });

  // Blog Admin
  app.get('/api/admin/blog', authenticateToken, (req, res) => {
    res.json(db.prepare('SELECT * FROM blog_posts ORDER BY created_at DESC').all());
  });
  app.post('/api/admin/blog', authenticateToken, (req, res) => {
    const { title, slug, content, cover_image, status } = req.body;
    try {
      const info = db.prepare('INSERT INTO blog_posts (title, slug, content, cover_image, status) VALUES (?, ?, ?, ?, ?)').run(title, slug, content, cover_image, status);
      res.json({ id: info.lastInsertRowid });
    } catch (err) {
      res.status(400).json({ error: 'Slug must be unique' });
    }
  });
  app.put('/api/admin/blog/:id', authenticateToken, (req, res) => {
    const { title, slug, content, cover_image, status } = req.body;
    db.prepare('UPDATE blog_posts SET title=?, slug=?, content=?, cover_image=?, status=? WHERE id=?').run(title, slug, content, cover_image, status, req.params.id);
    res.json({ success: true });
  });
  app.delete('/api/admin/blog/:id', authenticateToken, (req, res) => {
    db.prepare('DELETE FROM blog_posts WHERE id=?').run(req.params.id);
    res.json({ success: true });
  });

  // Testimonials Admin
  app.post('/api/admin/testimonials', authenticateToken, (req, res) => {
    const { customer_name, quote, avatar_url, display_order } = req.body;
    const info = db.prepare('INSERT INTO testimonials (customer_name, quote, avatar_url, display_order) VALUES (?, ?, ?, ?)').run(customer_name, quote, avatar_url, display_order || 0);
    res.json({ id: info.lastInsertRowid });
  });
  app.put('/api/admin/testimonials/:id', authenticateToken, (req, res) => {
    const { customer_name, quote, avatar_url, display_order } = req.body;
    db.prepare('UPDATE testimonials SET customer_name=?, quote=?, avatar_url=?, display_order=? WHERE id=?').run(customer_name, quote, avatar_url, display_order, req.params.id);
    res.json({ success: true });
  });
  app.delete('/api/admin/testimonials/:id', authenticateToken, (req, res) => {
    db.prepare('DELETE FROM testimonials WHERE id=?').run(req.params.id);
    res.json({ success: true });
  });

  // Events Admin
  app.post('/api/admin/events', authenticateToken, (req, res) => {
    const { title, date, description, image_url } = req.body;
    const info = db.prepare('INSERT INTO events (title, date, description, image_url) VALUES (?, ?, ?, ?)').run(title, date, description, image_url);
    res.json({ id: info.lastInsertRowid });
  });
  app.put('/api/admin/events/:id', authenticateToken, (req, res) => {
    const { title, date, description, image_url } = req.body;
    db.prepare('UPDATE events SET title=?, date=?, description=?, image_url=? WHERE id=?').run(title, date, description, image_url, req.params.id);
    res.json({ success: true });
  });
  app.delete('/api/admin/events/:id', authenticateToken, (req, res) => {
    db.prepare('DELETE FROM events WHERE id=?').run(req.params.id);
    res.json({ success: true });
  });

  // Contact Messages Admin
  app.get('/api/admin/contact', authenticateToken, (req, res) => {
    res.json(db.prepare('SELECT * FROM contact_messages ORDER BY created_at DESC').all());
  });
  app.put('/api/admin/contact/:id/read', authenticateToken, (req, res) => {
    db.prepare('UPDATE contact_messages SET is_read=? WHERE id=?').run(req.body.is_read, req.params.id);
    res.json({ success: true });
  });
  app.delete('/api/admin/contact/:id', authenticateToken, (req, res) => {
    db.prepare('DELETE FROM contact_messages WHERE id=?').run(req.params.id);
    res.json({ success: true });
  });

  // Team Admin
  app.get('/api/admin/team', authenticateToken, (req, res) => {
    res.json(db.prepare('SELECT * FROM team_members ORDER BY display_order ASC').all());
  });
  app.post('/api/admin/team', authenticateToken, (req, res) => {
    const { name, role, bio, image_url, display_order } = req.body;
    const info = db.prepare('INSERT INTO team_members (name, role, bio, image_url, display_order) VALUES (?, ?, ?, ?, ?)').run(name, role, bio, image_url, display_order || 0);
    res.json({ id: info.lastInsertRowid });
  });
  app.put('/api/admin/team/:id', authenticateToken, (req, res) => {
    const { name, role, bio, image_url, display_order } = req.body;
    db.prepare('UPDATE team_members SET name=?, role=?, bio=?, image_url=?, display_order=? WHERE id=?').run(name, role, bio, image_url, display_order, req.params.id);
    res.json({ success: true });
  });
  app.delete('/api/admin/team/:id', authenticateToken, (req, res) => {
    db.prepare('DELETE FROM team_members WHERE id=?').run(req.params.id);
    res.json({ success: true });
  });

  // Sitemap Generation
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = process.env.APP_URL || 'http://localhost:3000';
    const staticPages = ['', '/menu', '/about', '/reservations', '/blog', '/contact'];
    const blogPosts = db.prepare("SELECT slug, created_at FROM blog_posts WHERE status = 'Published'").all() as any[];

    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

    staticPages.forEach(page => {
      xml += `  <url>\n    <loc>${baseUrl}${page}</loc>\n    <changefreq>weekly</changefreq>\n    <priority>${page === '' ? '1.0' : '0.8'}</priority>\n  </url>\n`;
    });

    blogPosts.forEach(post => {
      xml += `  <url>\n    <loc>${baseUrl}/blog/${post.slug}</loc>\n    <lastmod>${new Date(post.created_at || Date.now()).toISOString()}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n`;
    });

    xml += '</urlset>';

    res.header('Content-Type', 'application/xml');
    res.send(xml);
  });

  // --- Vite Middleware ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
