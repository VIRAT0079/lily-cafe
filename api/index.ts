import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { createClient } from '@supabase/supabase-js';
import nodemailer from 'nodemailer';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';

const app = express();

// Use helmet for security headers (XSS, HSTS, etc.)
app.use(helmet());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET && process.env.NODE_ENV === 'production') {
  throw new Error('JWT_SECRET is required in production environment');
}
const SECRET = JWT_SECRET || 'dev-only-secret-key';

// Rate limiters
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 login attempts per window
  message: { error: 'Too many login attempts, please try again after 15 minutes' },
  standardHeaders: true,
  legacyHeaders: false,
});

const submissionLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10, // Limit each IP to 10 submissions per hour
  message: { error: 'Too many requests, please try again later' },
  standardHeaders: true,
  legacyHeaders: false,
});

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

// Email setup
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.ethereal.email',
  port: parseInt(process.env.SMTP_PORT || '587'),
  auth: {
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
  },
});

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@lilycafe.com';

const sendNotificationEmail = async (subject: string, text: string) => {
  try {
    if (!process.env.SMTP_HOST) return;
    await transporter.sendMail({ from: '"Lily Cafe" <noreply@lilycafe.com>', to: ADMIN_EMAIL, subject, text });
  } catch (err) {
    console.error('Email error:', err);
  }
};

// Auth middleware
const auth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, SECRET, (err: any, user: any) => {
    if (err) return res.sendStatus(403);
    (req as any).user = user;
    next();
  });
};

// ─── Public Routes ────────────────────────────────────────────────────────────

app.post('/api/admin/login', loginLimiter, async (req, res) => {
  const { username, password } = req.body;
  if (typeof username !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ error: 'Invalid input' });
  }
  const { data: user } = await supabase.from('admin_users').select('*').eq('username', username).single();
  if (user && bcrypt.compareSync(password, user.password_hash)) {
    const token = jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: '24h' });
    res.json({ token });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.get('/api/settings', async (_req, res) => {
  const { data } = await supabase.from('site_settings').select('*');
  const obj = (data || []).reduce((acc: any, row: any) => { acc[row.key] = row.value; return acc; }, {});
  res.json(obj);
});

app.get('/api/search', async (req, res) => {
  const q = req.query.q as string;
  if (!q) return res.json({ menu: [], blog: [], events: [] });
  const pattern = `%${q}%`;
  const [menuRes, blogRes, eventsRes] = await Promise.all([
    supabase.from('menu_items').select('*').or(`name.ilike.${pattern},description.ilike.${pattern}`),
    supabase.from('blog_posts').select('*').eq('status', 'Published').or(`title.ilike.${pattern},content.ilike.${pattern}`),
    supabase.from('events').select('*').or(`title.ilike.${pattern},description.ilike.${pattern}`),
  ]);
  res.json({ menu: menuRes.data || [], blog: blogRes.data || [], events: eventsRes.data || [] });
});

app.get('/api/menu', async (_req, res) => {
  const { data } = await supabase.from('menu_items').select('*');
  res.json(data || []);
});

app.get('/api/testimonials', async (_req, res) => {
  const { data } = await supabase.from('testimonials').select('*').order('display_order');
  res.json(data || []);
});

app.get('/api/events', async (_req, res) => {
  const { data } = await supabase.from('events').select('*').order('date');
  res.json(data || []);
});

app.get('/api/team', async (_req, res) => {
  const { data } = await supabase.from('team_members').select('*').order('display_order');
  res.json(data || []);
});

app.get('/api/blog', async (_req, res) => {
  const { data } = await supabase.from('blog_posts').select('*').eq('status', 'Published').order('created_at', { ascending: false });
  res.json(data || []);
});

app.get('/api/blog/:slug', async (req, res) => {
  const { data } = await supabase.from('blog_posts').select('*').eq('slug', req.params.slug).eq('status', 'Published').single();
  if (data) res.json(data);
  else res.status(404).json({ error: 'Not found' });
});

app.post('/api/reservations', submissionLimiter, async (req, res) => {
  const { name, phone, date, time, guests, special_requests } = req.body;

  // Basic validation
  if (!name || name.length > 100 || !phone || phone.length > 20) {
    return res.status(400).json({ error: 'Invalid name or phone' });
  }

  const { data, error } = await supabase.from('reservations').insert({ name, phone, date, time, guests, special_requests }).select('id').single();
  if (error) return res.status(500).json({ error: 'Failed to create reservation' });
  sendNotificationEmail('New Reservation - Lily Cafe', `Name: ${name}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}\nGuests: ${guests}\nNotes: ${special_requests || 'None'}`);
  res.json({ id: data.id, status: 'Pending' });
});

app.post('/api/contact', submissionLimiter, async (req, res) => {
  const { name, email, phone, message } = req.body;

  // Basic validation
  if (!name || name.length > 100 || !email || email.length > 100 || !message || message.length > 2000) {
    return res.status(400).json({ error: 'Invalid input length' });
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email format' });
  }

  const { data, error } = await supabase.from('contact_messages').insert({ name, email, phone, message }).select('id').single();
  if (error) return res.status(500).json({ error: 'Failed to send message' });
  sendNotificationEmail('New Contact Message - Lily Cafe', `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'N/A'}\nMessage:\n${message}`);
  res.json({ id: data.id });
});

// ─── Admin Routes (Protected) ─────────────────────────────────────────────────

app.get('/api/admin/stats', auth, async (_req, res) => {
  const [resData, menuData, blogData, msgData] = await Promise.all([
    supabase.from('reservations').select('status'),
    supabase.from('menu_items').select('id', { count: 'exact', head: true }),
    supabase.from('blog_posts').select('id', { count: 'exact', head: true }),
    supabase.from('contact_messages').select('id', { count: 'exact', head: true }).eq('is_read', false),
  ]);
  const reservations = (resData.data || []).reduce((acc: any, r: any) => {
    const found = acc.find((x: any) => x.status === r.status);
    if (found) found.count++;
    else acc.push({ status: r.status, count: 1 });
    return acc;
  }, []);
  res.json({ reservations, menuItems: { count: menuData.count }, blogPosts: { count: blogData.count }, unreadMessages: { count: msgData.count } });
});

app.put('/api/admin/settings', auth, async (req, res) => {
  const updates = Object.entries(req.body).map(([key, value]) =>
    supabase.from('site_settings').upsert({ key, value: value as string })
  );
  await Promise.all(updates);
  res.json({ success: true });
});

// Menu
app.post('/api/admin/menu', auth, async (req, res) => {
  const { name, description, price, category, image_url } = req.body;
  const { data } = await supabase.from('menu_items').insert({ name, description, price, category, image_url }).select('id').single();
  res.json({ id: data?.id });
});
app.put('/api/admin/menu/:id', auth, async (req, res) => {
  const { name, description, price, category, image_url } = req.body;
  await supabase.from('menu_items').update({ name, description, price, category, image_url }).eq('id', req.params.id);
  res.json({ success: true });
});
app.delete('/api/admin/menu/:id', auth, async (req, res) => {
  await supabase.from('menu_items').delete().eq('id', req.params.id);
  res.json({ success: true });
});

// Reservations
app.get('/api/admin/reservations', auth, async (_req, res) => {
  const { data } = await supabase.from('reservations').select('*').order('created_at', { ascending: false });
  res.json(data || []);
});
app.put('/api/admin/reservations/:id/status', auth, async (req, res) => {
  await supabase.from('reservations').update({ status: req.body.status }).eq('id', req.params.id);
  res.json({ success: true });
});
app.delete('/api/admin/reservations/:id', auth, async (req, res) => {
  await supabase.from('reservations').delete().eq('id', req.params.id);
  res.json({ success: true });
});

// Blog
app.get('/api/admin/blog', auth, async (_req, res) => {
  const { data } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false });
  res.json(data || []);
});
app.post('/api/admin/blog', auth, async (req, res) => {
  const { title, slug, content, cover_image, status } = req.body;
  const { data, error } = await supabase.from('blog_posts').insert({ title, slug, content, cover_image, status }).select('id').single();
  if (error) return res.status(400).json({ error: 'Slug must be unique' });
  res.json({ id: data?.id });
});
app.put('/api/admin/blog/:id', auth, async (req, res) => {
  const { title, slug, content, cover_image, status } = req.body;
  await supabase.from('blog_posts').update({ title, slug, content, cover_image, status }).eq('id', req.params.id);
  res.json({ success: true });
});
app.delete('/api/admin/blog/:id', auth, async (req, res) => {
  await supabase.from('blog_posts').delete().eq('id', req.params.id);
  res.json({ success: true });
});

// Testimonials
app.post('/api/admin/testimonials', auth, async (req, res) => {
  const { customer_name, quote, avatar_url, display_order } = req.body;
  const { data } = await supabase.from('testimonials').insert({ customer_name, quote, avatar_url, display_order: display_order || 0 }).select('id').single();
  res.json({ id: data?.id });
});
app.put('/api/admin/testimonials/:id', auth, async (req, res) => {
  const { customer_name, quote, avatar_url, display_order } = req.body;
  await supabase.from('testimonials').update({ customer_name, quote, avatar_url, display_order }).eq('id', req.params.id);
  res.json({ success: true });
});
app.delete('/api/admin/testimonials/:id', auth, async (req, res) => {
  await supabase.from('testimonials').delete().eq('id', req.params.id);
  res.json({ success: true });
});

// Events
app.post('/api/admin/events', auth, async (req, res) => {
  const { title, date, description, image_url } = req.body;
  const { data } = await supabase.from('events').insert({ title, date, description, image_url }).select('id').single();
  res.json({ id: data?.id });
});
app.put('/api/admin/events/:id', auth, async (req, res) => {
  const { title, date, description, image_url } = req.body;
  await supabase.from('events').update({ title, date, description, image_url }).eq('id', req.params.id);
  res.json({ success: true });
});
app.delete('/api/admin/events/:id', auth, async (req, res) => {
  await supabase.from('events').delete().eq('id', req.params.id);
  res.json({ success: true });
});

// Contact
app.get('/api/admin/contact', auth, async (_req, res) => {
  const { data } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false });
  res.json(data || []);
});
app.put('/api/admin/contact/:id/read', auth, async (req, res) => {
  await supabase.from('contact_messages').update({ is_read: req.body.is_read }).eq('id', req.params.id);
  res.json({ success: true });
});
app.delete('/api/admin/contact/:id', auth, async (req, res) => {
  await supabase.from('contact_messages').delete().eq('id', req.params.id);
  res.json({ success: true });
});

// Team
app.get('/api/admin/team', auth, async (_req, res) => {
  const { data } = await supabase.from('team_members').select('*').order('display_order');
  res.json(data || []);
});
app.post('/api/admin/team', auth, async (req, res) => {
  const { name, role, bio, image_url, display_order } = req.body;
  const { data } = await supabase.from('team_members').insert({ name, role, bio, image_url, display_order: display_order || 0 }).select('id').single();
  res.json({ id: data?.id });
});
app.put('/api/admin/team/:id', auth, async (req, res) => {
  const { name, role, bio, image_url, display_order } = req.body;
  await supabase.from('team_members').update({ name, role, bio, image_url, display_order }).eq('id', req.params.id);
  res.json({ success: true });
});
app.delete('/api/admin/team/:id', auth, async (req, res) => {
  await supabase.from('team_members').delete().eq('id', req.params.id);
  res.json({ success: true });
});

export default app;
