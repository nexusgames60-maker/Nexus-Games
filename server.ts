import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import cookieParser from "cookie-parser";
import cors from "cors";
import { fileURLToPath } from "url";
import { dirname } from "path";
import Database from "better-sqlite3";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dbPath = process.env.DATABASE_PATH || "nexus.db";
const db = new Database(dbPath);
const JWT_SECRET = process.env.JWT_SECRET || "nexus-gaming-secret-key-2024";

// Email Transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_PORT === "465",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function sendOrderNotification(orderId: number, userId: number, totalAmount: number, items: any[]) {
  const adminEmail = process.env.ADMIN_EMAIL || "uzairtirmizi35@gmail.com";
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER) {
    console.log("SMTP not configured, skipping email notification.");
    return;
  }

  const user = db.prepare("SELECT username, email FROM users WHERE id = ?").get(userId) as any;
  const itemsHtml = items.map(item => `
    <tr>
      <td style="padding: 15px; border-bottom: 1px solid #2d2d2d;">
        <div style="font-weight: 600; color: #ffffff; font-size: 14px;">${item.title}</div>
        <div style="font-size: 11px; color: #888888; text-transform: uppercase; letter-spacing: 1px; margin-top: 4px;">Steam Global Account</div>
      </td>
      <td style="padding: 15px; border-bottom: 1px solid #2d2d2d; text-align: right; vertical-align: middle;">
        <span style="color: #6366f1; font-weight: 700; font-size: 14px;">PKR ${item.discount_price}</span>
      </td>
    </tr>
  `).join('');

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>New Order Received</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #09090b; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
      <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #09090b;">
        <tr>
          <td align="center" style="padding: 40px 0;">
            <table border="0" cellpadding="0" cellspacing="0" width="600" style="background-color: #18181b; border-radius: 24px; overflow: hidden; border: 1px solid #27272a; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.5);">
              <!-- Header -->
              <tr>
                <td style="background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%); padding: 40px 40px 30px 40px; text-align: center;">
                  <div style="background-color: rgba(255, 255, 255, 0.1); display: inline-block; padding: 12px; border-radius: 16px; margin-bottom: 20px;">
                    <img src="https://img.icons8.com/fluency/48/000000/shopping-cart.png" width="32" height="32" alt="Cart" style="display: block;">
                  </div>
                  <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: 800; text-transform: uppercase; letter-spacing: -0.5px;">New Order Received!</h1>
                  <p style="margin: 8px 0 0; color: rgba(255, 255, 255, 0.8); font-size: 14px; font-weight: 500;">Order ID: <span style="color: #ffffff; font-weight: 700;">#${orderId}</span></p>
                </td>
              </tr>
              
              <!-- Content -->
              <tr>
                <td style="padding: 40px;">
                  <!-- Customer Info -->
                  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 30px;">
                    <tr>
                      <td style="background-color: #27272a; padding: 20px; border-radius: 16px; border: 1px solid #3f3f46;">
                        <div style="color: #a1a1aa; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px;">Customer Details</div>
                        <div style="color: #ffffff; font-size: 16px; font-weight: 600; margin-bottom: 4px;">${user.username}</div>
                        <div style="color: #6366f1; font-size: 14px; font-weight: 500;">${user.email}</div>
                      </td>
                    </tr>
                  </table>

                  <!-- Order Summary -->
                  <div style="color: #ffffff; font-size: 18px; font-weight: 700; margin-bottom: 20px;">Order Summary</div>
                  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse;">
                    <thead>
                      <tr>
                        <th style="padding: 12px 15px; text-align: left; background-color: #27272a; color: #a1a1aa; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; border-radius: 8px 0 0 8px;">Product</th>
                        <th style="padding: 12px 15px; text-align: right; background-color: #27272a; color: #a1a1aa; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; border-radius: 0 8px 8px 0;">Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${itemsHtml}
                    </tbody>
                    <tfoot>
                      <tr>
                        <td style="padding: 20px 15px; text-align: left; color: #ffffff; font-size: 16px; font-weight: 700;">Total Revenue</td>
                        <td style="padding: 20px 15px; text-align: right; color: #10b981; font-size: 20px; font-weight: 800;">PKR ${totalAmount}</td>
                      </tr>
                    </tfoot>
                  </table>

                  <!-- Action Button -->
                  <div style="margin-top: 40px; text-align: center;">
                    <a href="${process.env.APP_URL}/admin/orders" style="background-color: #6366f1; color: #ffffff; padding: 16px 32px; text-decoration: none; border-radius: 12px; font-weight: 700; font-size: 16px; display: inline-block; box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.3);">
                      Open Admin Dashboard
                    </a>
                  </div>
                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="padding: 0 40px 40px 40px; text-align: center;">
                  <div style="height: 1px; background-color: #27272a; margin-bottom: 30px;"></div>
                  <div style="color: #ffffff; font-size: 14px; font-weight: 700; margin-bottom: 8px;">NEXUS GAMES</div>
                  <div style="color: #71717a; font-size: 12px; font-weight: 500; line-height: 1.5;">
                    Premium Steam Global Accounts & Offline Gaming Solutions.<br>
                    This is an automated notification for the administrator.
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;

  try {
    await transporter.sendMail({
      from: `"Nexus Games" <${process.env.SMTP_USER}>`,
      to: adminEmail,
      subject: `🔥 NEW ORDER: #${orderId} - PKR ${totalAmount}`,
      html: html,
    });
    console.log(`Order notification sent to ${adminEmail}`);
  } catch (error) {
    console.error("Failed to send order notification:", error);
  }
}

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    email TEXT UNIQUE,
    password TEXT,
    role TEXT DEFAULT 'user',
    is_verified INTEGER DEFAULT 0,
    verification_code TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS games (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    price REAL,
    discount_price REAL,
    image_url TEXT,
    banner_url TEXT,
    category TEXT,
    publisher TEXT,
    release_date TEXT,
    steam_link TEXT,
    is_featured INTEGER DEFAULT 0,
    is_trending INTEGER DEFAULT 0,
    is_new INTEGER DEFAULT 0,
    system_requirements TEXT
  );

  CREATE TABLE IF NOT EXISTS game_keys (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    game_id INTEGER,
    key_code TEXT,
    is_sold INTEGER DEFAULT 0,
    FOREIGN KEY(game_id) REFERENCES games(id)
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    total_amount REAL,
    status TEXT DEFAULT 'pending',
    payment_method TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER,
    game_id INTEGER,
    price REAL,
    key_code TEXT,
    FOREIGN KEY(order_id) REFERENCES orders(id),
    FOREIGN KEY(game_id) REFERENCES games(id)
  );

  CREATE TABLE IF NOT EXISTS wishlist (
    user_id INTEGER,
    game_id INTEGER,
    PRIMARY KEY(user_id, game_id),
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(game_id) REFERENCES games(id)
  );

  CREATE TABLE IF NOT EXISTS chat_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER,
    sender_id INTEGER,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(order_id) REFERENCES orders(id),
    FOREIGN KEY(sender_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    game_id INTEGER,
    rating INTEGER,
    comment TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(game_id) REFERENCES games(id)
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );

  INSERT OR IGNORE INTO settings (key, value) VALUES ('home_banner_url', 'https://picsum.photos/seed/gaming/1920/1080');
`);

// Add columns for email verification if they don't exist
try {
  db.prepare("ALTER TABLE users ADD COLUMN is_verified INTEGER DEFAULT 0").run();
} catch (e) {}
try {
  db.prepare("ALTER TABLE users ADD COLUMN verification_code TEXT").run();
} catch (e) {}

// Add system_requirements column if it doesn't exist (for existing databases)
try {
  db.prepare("ALTER TABLE games ADD COLUMN system_requirements TEXT").run();
} catch (e) {
  // Column already exists or other error
}

// Seed initial admin if not exists
const adminExists = db.prepare("SELECT * FROM users WHERE role = 'admin'").get();
if (!adminExists) {
  const hashedPassword = bcrypt.hashSync("admin123", 10);
  db.prepare("INSERT INTO users (username, email, password, role, is_verified) VALUES (?, ?, ?, ?, 1)").run(
    "admin",
    "admin@nexus.com",
    hashedPassword,
    "admin"
  );
} else {
  // Ensure existing admin is verified
  db.prepare("UPDATE users SET is_verified = 1 WHERE role = 'admin'").run();
}

// Seed some games if empty
const gamesCount = db.prepare("SELECT COUNT(*) as count FROM games").get() as { count: number };
if (gamesCount.count === 0) {
  const sampleGames = [
    { title: "Cyberpunk 2077", price: 59.99, discount_price: 29.99, category: "RPG", image_url: "https://picsum.photos/seed/cyberpunk/400/600", is_featured: 1 },
    { title: "Elden Ring", price: 59.99, discount_price: 49.99, category: "Action", image_url: "https://picsum.photos/seed/elden/400/600", is_trending: 1 },
    { title: "Resident Evil Village", price: 39.99, discount_price: 19.99, category: "Horror", image_url: "https://picsum.photos/seed/re8/400/600", is_new: 1 },
    { title: "Red Dead Redemption 2", price: 59.99, discount_price: 19.79, category: "Open World", image_url: "https://picsum.photos/seed/rdr2/400/600", is_featured: 1 },
    { title: "The Witcher 3", price: 39.99, discount_price: 9.99, category: "RPG", image_url: "https://picsum.photos/seed/witcher/400/600", is_trending: 1 },
    { title: "Hades", price: 24.99, discount_price: 12.49, category: "Action", image_url: "https://picsum.photos/seed/hades/400/600", is_new: 1 }
  ];

  const insertGame = db.prepare("INSERT INTO games (title, price, discount_price, category, image_url, is_featured, is_trending, is_new) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
  const insertKey = db.prepare("INSERT INTO game_keys (game_id, key_code) VALUES (?, ?)");

  sampleGames.forEach(g => {
    const result = insertGame.run(g.title, g.price, g.discount_price, g.category, g.image_url, g.is_featured || 0, g.is_trending || 0, g.is_new || 0);
    const gameId = result.lastInsertRowid;
    // Add some dummy keys
    for (let i = 0; i < 20; i++) {
      insertKey.run(gameId, `NEXUS-${Math.random().toString(36).substring(2, 10).toUpperCase()}`);
    }
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());
  app.use(cookieParser());

  // Auth Middleware
  const authenticate = (req: any, res: any, next: any) => {
    const token = req.cookies.token;
    if (!token) return res.status(401).json({ message: "Unauthorized" });
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.user = decoded;
      next();
    } catch (err) {
      res.status(401).json({ message: "Invalid token" });
    }
  };

  const isAdmin = (req: any, res: any, next: any) => {
    if (req.user.role !== 'admin') return res.status(403).json({ message: "Forbidden" });
    next();
  };

  // --- API ROUTES ---

  // Auth
  app.post("/api/auth/register", async (req, res) => {
    const { username, email, password } = req.body;
    try {
      const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
      const hashedPassword = bcrypt.hashSync(password, 10);
      
      const result = db.prepare("INSERT INTO users (username, email, password, verification_code, is_verified) VALUES (?, ?, ?, ?, 0)").run(username, email, hashedPassword, verificationCode);
      
      // Send verification email
      if (process.env.SMTP_HOST && process.env.SMTP_USER) {
        const html = `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
            <h2 style="color: #4f46e5; text-align: center;">Verify Your Account</h2>
            <p>Hello <strong>${username}</strong>,</p>
            <p>Thank you for registering at Nexus Games. Please use the following code to verify your account:</p>
            <div style="background: #f3f4f6; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #1f2937; border-radius: 8px; margin: 20px 0;">
              ${verificationCode}
            </div>
            <p>If you did not request this, please ignore this email.</p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
            <p style="font-size: 12px; color: #6b7280; text-align: center;">Nexus Games - Premium Steam Offline Games</p>
          </div>
        `;

        await transporter.sendMail({
          from: `"Nexus Games" <${process.env.SMTP_USER}>`,
          to: email,
          subject: "🔐 Verify Your Nexus Games Account",
          html: html,
        });
      }

      res.status(201).json({ id: result.lastInsertRowid, message: "Verification code sent to email" });
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  });

  app.post("/api/auth/verify", (req, res) => {
    const { email, code } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as any;
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    if (user.verification_code === code) {
      db.prepare("UPDATE users SET is_verified = 1, verification_code = NULL WHERE id = ?").run(user.id);
      res.json({ message: "Account verified successfully" });
    } else {
      res.status(400).json({ message: "Invalid verification code" });
    }
  });

  app.post("/api/auth/resend-code", async (req, res) => {
    const { email } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as any;
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    if (user.is_verified) {
      return res.status(400).json({ message: "Account already verified" });
    }
    
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    db.prepare("UPDATE users SET verification_code = ? WHERE id = ?").run(verificationCode, user.id);
    
    if (process.env.SMTP_HOST && process.env.SMTP_USER) {
      const html = `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
          <h2 style="color: #4f46e5; text-align: center;">New Verification Code</h2>
          <p>Hello <strong>${user.username}</strong>,</p>
          <p>Your new verification code is:</p>
          <div style="background: #f3f4f6; padding: 20px; text-align: center; font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #1f2937; border-radius: 8px; margin: 20px 0;">
            ${verificationCode}
          </div>
          <p>If you did not request this, please ignore this email.</p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;">
          <p style="font-size: 12px; color: #6b7280; text-align: center;">Nexus Games - Premium Steam Offline Games</p>
        </div>
      `;

      await transporter.sendMail({
        from: `"Nexus Games" <${process.env.SMTP_USER}>`,
        to: email,
        subject: "🔐 New Verification Code - Nexus Games",
        html: html,
      });
    }
    
    res.json({ message: "Verification code resent" });
  });

  app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;
    const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email) as any;
    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    
    if (user.is_verified === 0) {
      return res.status(403).json({ message: "Please verify your email first", unverified: true, email: user.email });
    }

    const token = jwt.sign({ id: user.id, username: user.username, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
    res.cookie("token", token, { httpOnly: true, secure: true, sameSite: 'none' });
    res.json({ id: user.id, username: user.username, role: user.role });
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("token");
    res.json({ message: "Logged out" });
  });

  app.get("/api/auth/me", authenticate, (req: any, res) => {
    res.json(req.user);
  });

  // Settings
  app.get("/api/settings/:key", (req, res) => {
    const setting = db.prepare("SELECT value FROM settings WHERE key = ?").get(req.params.key) as any;
    res.json({ value: setting ? setting.value : null });
  });

  app.post("/api/settings/:key", authenticate, isAdmin, (req, res) => {
    const { value } = req.body;
    db.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)").run(req.params.key, value);
    res.json({ message: "Setting updated" });
  });

  // Games
  app.get("/api/games", (req, res) => {
    const { category, search, featured, trending, new: isNew, page = 1, limit = 12 } = req.query;
    const offset = (Number(page) - 1) * Number(limit);
    
    let query = "SELECT * FROM games WHERE 1=1";
    let countQuery = "SELECT COUNT(*) as total FROM games WHERE 1=1";
    const params: any[] = [];

    if (category) {
      query += " AND category = ?";
      countQuery += " AND category = ?";
      params.push(category);
    }
    if (search) {
      query += " AND title LIKE ?";
      countQuery += " AND title LIKE ?";
      params.push(`%${search}%`);
    }
    if (featured) {
      query += " AND is_featured = 1";
      countQuery += " AND is_featured = 1";
    }
    if (trending) {
      query += " AND is_trending = 1";
      countQuery += " AND is_trending = 1";
    }

    if (isNew) {
      query += " ORDER BY id DESC";
    } else {
      query += " ORDER BY title ASC";
    }

    query += " LIMIT ? OFFSET ?";
    const games = db.prepare(query).all(...params, Number(limit), offset);
    const total = (db.prepare(countQuery).get(...params) as any).total;

    res.json({
      games,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit))
      }
    });
  });

  app.get("/api/games/:id", (req, res) => {
    const game = db.prepare("SELECT * FROM games WHERE id = ?").get(req.params.id);
    if (!game) return res.status(404).json({ message: "Game not found" });
    res.json(game);
  });

  app.get("/api/games/:id/reviews", (req, res) => {
    const reviews = db.prepare(`
      SELECT r.*, u.username 
      FROM reviews r 
      JOIN users u ON r.user_id = u.id 
      WHERE r.game_id = ? 
      ORDER BY r.created_at DESC
    `).all(req.params.id);
    res.json(reviews);
  });

  app.post("/api/games/:id/reviews", authenticate, (req, res) => {
    const { rating, comment } = req.body;
    const userId = (req as any).user.id;
    const gameId = req.params.id;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    try {
      db.prepare("INSERT INTO reviews (user_id, game_id, rating, comment) VALUES (?, ?, ?, ?)")
        .run(userId, gameId, rating, comment);
      res.status(201).json({ message: "Review added" });
    } catch (error: any) {
      res.status(500).json({ message: "Failed to add review", error: error.message });
    }
  });

  // Cart & Orders
  app.post("/api/orders", authenticate, (req: any, res) => {
    const { items, totalAmount, paymentMethod } = req.body;
    const userId = req.user.id;

    try {
      const transaction = db.transaction(() => {
        const orderResult = db.prepare("INSERT INTO orders (user_id, total_amount, payment_method, status) VALUES (?, ?, ?, ?)").run(userId, totalAmount, paymentMethod, 'completed');
        const orderId = orderResult.lastInsertRowid;

        for (const item of items) {
          // Find an available key
          const key = db.prepare("SELECT * FROM game_keys WHERE game_id = ? AND is_sold = 0 LIMIT 1").get(item.id) as any;
          if (!key) throw new Error(`No keys available for ${item.title}`);

          db.prepare("UPDATE game_keys SET is_sold = 1 WHERE id = ?").run(key.id);
          db.prepare("INSERT INTO order_items (order_id, game_id, price, key_code) VALUES (?, ?, ?, ?)").run(orderId, item.id, item.discount_price, key.key_code);
        }
        return orderId;
      });

      const orderId = transaction();
      
      // Send notification to admin
      sendOrderNotification(Number(orderId), userId, totalAmount, items);

      res.status(201).json({ orderId });
    } catch (err: any) {
      res.status(400).json({ message: err.message });
    }
  });

  app.get("/api/orders/my", authenticate, (req: any, res) => {
    const orders = db.prepare(`
      SELECT o.*, GROUP_CONCAT(g.title) as games
      FROM orders o
      JOIN order_items oi ON o.id = oi.order_id
      JOIN games g ON oi.game_id = g.id
      WHERE o.user_id = ?
      GROUP BY o.id
      ORDER BY o.created_at DESC
    `).all(req.user.id);
    res.json(orders);
  });

  app.get("/api/orders/:id", authenticate, (req: any, res) => {
    const order = db.prepare("SELECT * FROM orders WHERE id = ? AND (user_id = ? OR EXISTS(SELECT 1 FROM users WHERE id = ? AND role = 'admin'))").get(req.params.id, req.user.id, req.user.id) as any;
    if (!order) return res.status(404).json({ message: "Order not found" });
    const items = db.prepare(`
      SELECT oi.*, g.title, g.image_url
      FROM order_items oi
      JOIN games g ON oi.game_id = g.id
      WHERE oi.order_id = ?
    `).all(req.params.id);
    res.json({ ...order, items });
  });

  app.get("/api/orders/:id/messages", authenticate, (req: any, res) => {
    const order = db.prepare("SELECT * FROM orders WHERE id = ? AND (user_id = ? OR EXISTS(SELECT 1 FROM users WHERE id = ? AND role = 'admin'))").get(req.params.id, req.user.id, req.user.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const messages = db.prepare(`
      SELECT m.*, u.username, u.role
      FROM chat_messages m
      JOIN users u ON m.sender_id = u.id
      WHERE m.order_id = ?
      ORDER BY m.created_at ASC
    `).all(req.params.id);
    res.json(messages);
  });

  app.post("/api/orders/:id/messages", authenticate, (req: any, res) => {
    const { message } = req.body;
    const order = db.prepare("SELECT * FROM orders WHERE id = ? AND (user_id = ? OR EXISTS(SELECT 1 FROM users WHERE id = ? AND role = 'admin'))").get(req.params.id, req.user.id, req.user.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    db.prepare("INSERT INTO chat_messages (order_id, sender_id, message) VALUES (?, ?, ?)").run(req.params.id, req.user.id, message);
    res.status(201).json({ message: "Message sent" });
  });

  // Admin Routes
  app.get("/api/admin/stats", authenticate, isAdmin, (req, res) => {
    const totalSales = db.prepare("SELECT SUM(total_amount) as total FROM orders").get() as any;
    const totalUsers = db.prepare("SELECT COUNT(*) as count FROM users").get() as any;
    const totalGames = db.prepare("SELECT COUNT(*) as count FROM games").get() as any;
    const pendingOrders = db.prepare("SELECT COUNT(*) as count FROM orders WHERE status = 'pending'").get() as any;
    const recentOrders = db.prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT 5").all();
    res.json({
      revenue: totalSales.total || 0,
      users: totalUsers.count,
      games: totalGames.count,
      pendingOrders: pendingOrders.count,
      recentOrders
    });
  });

  app.post("/api/admin/games", authenticate, isAdmin, (req, res) => {
    const { title, description, price, discount_price, image_url, category, is_featured, is_trending, system_requirements } = req.body;
    const result = db.prepare("INSERT INTO games (title, description, price, discount_price, image_url, category, is_featured, is_trending, system_requirements) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)").run(title, description, price, discount_price, image_url, category, is_featured || 0, is_trending || 0, system_requirements || '');
    res.status(201).json({ id: result.lastInsertRowid });
  });

  app.put("/api/admin/games/:id", authenticate, isAdmin, (req, res) => {
    const { title, description, price, discount_price, image_url, category, is_featured, is_trending, system_requirements } = req.body;
    db.prepare("UPDATE games SET title = ?, description = ?, price = ?, discount_price = ?, image_url = ?, category = ?, is_featured = ?, is_trending = ?, system_requirements = ? WHERE id = ?")
      .run(title, description, price, discount_price, image_url, category, is_featured || 0, is_trending || 0, system_requirements || '', req.params.id);
    res.json({ message: "Game updated" });
  });

  app.delete("/api/admin/games/:id", authenticate, isAdmin, (req, res) => {
    const gameId = req.params.id;
    const deleteTransaction = db.transaction(() => {
      // Delete everything related to this game to ensure it can be removed
      db.prepare("DELETE FROM game_keys WHERE game_id = ?").run(gameId);
      db.prepare("DELETE FROM wishlist WHERE game_id = ?").run(gameId);
      db.prepare("DELETE FROM reviews WHERE game_id = ?").run(gameId);
      db.prepare("DELETE FROM order_items WHERE game_id = ?").run(gameId);
      db.prepare("DELETE FROM games WHERE id = ?").run(gameId);
    });
    
    try {
      deleteTransaction();
      res.json({ message: "Game deleted successfully" });
    } catch (error: any) {
      console.error("Delete error:", error);
      res.status(500).json({ 
        message: "Failed to delete game", 
        error: error.message 
      });
    }
  });

  app.post("/api/admin/keys", authenticate, isAdmin, (req, res) => {
    const { gameId, keys } = req.body; // keys is an array of strings
    const insert = db.prepare("INSERT INTO game_keys (game_id, key_code) VALUES (?, ?)");
    const transaction = db.transaction((keys) => {
      for (const key of keys) insert.run(gameId, key);
    });
    transaction(keys);
    res.json({ message: "Keys added" });
  });

  app.get("/api/admin/orders", authenticate, isAdmin, (req, res) => {
    const orders = db.prepare(`
      SELECT o.*, u.username, u.email
      FROM orders o
      JOIN users u ON o.user_id = u.id
      ORDER BY o.created_at DESC
    `).all();
    
    const ordersWithItems = orders.map((order: any) => {
      const items = db.prepare(`
        SELECT oi.*, g.title
        FROM order_items oi
        JOIN games g ON oi.game_id = g.id
        WHERE oi.order_id = ?
      `).all(order.id);
      return { ...order, items };
    });
    
    res.json(ordersWithItems);
  });

  app.get("/api/admin/users/search", authenticate, isAdmin, (req, res) => {
    const { email } = req.query;
    if (!email || typeof email !== 'string') return res.json([]);
    const users = db.prepare("SELECT id, username, email, role FROM users WHERE email LIKE ? AND role != 'admin' LIMIT 5").all(`%${email}%`);
    res.json(users);
  });

  app.post("/api/admin/users/:id/promote", authenticate, isAdmin, (req, res) => {
    db.prepare("UPDATE users SET role = 'admin' WHERE id = ?").run(req.params.id);
    res.json({ message: "User promoted to admin" });
  });

  app.get("/sitemap.xml", (req, res) => {
    const games = db.prepare("SELECT id FROM games").all() as { id: number }[];
    const baseUrl = "https://ais-pre-cpij3eqbobk63fgaux7vem-103337167629.asia-southeast1.run.app";
    
    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/</loc>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/store</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>`;

    games.forEach(game => {
      sitemap += `
  <url>
    <loc>${baseUrl}/game/${game.id}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;
    });

    sitemap += `\n</urlset>`;
    
    res.header('Content-Type', 'application/xml');
    res.send(sitemap);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
