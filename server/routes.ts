import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProductSchema, insertSellerSubmissionSchema, insertServiceRequestSchema } from "@shared/schema";
import session from "express-session";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
import connectPgSimple from "connect-pg-simple";
import { pool } from "./db";

const scryptAsync = promisify(scrypt);

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function comparePasswords(supplied: string, stored: string): Promise<boolean> {
  const [hashed, salt] = stored.split(".");
  const hashedBuf = Buffer.from(hashed, "hex");
  const suppliedBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
  return timingSafeEqual(hashedBuf, suppliedBuf);
}

function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ message: "غير مصرح" });
  }
  next();
}

declare module "express-session" {
  interface SessionData {
    userId: number;
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  const PgStore = connectPgSimple(session);

  app.set("trust proxy", 1);

  app.use(
    session({
      store: new PgStore({
        pool,
        createTableIfMissing: true,
      }),
      secret: process.env.SESSION_SECRET!,
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 7 * 24 * 60 * 60 * 1000,
        sameSite: "lax",
      },
    })
  );

  app.post("/api/auth/register", async (req, res) => {
    try {
      const { username, password } = req.body;
      if (!username || !password) {
        return res.status(400).json({ message: "اسم المستخدم وكلمة المرور مطلوبة" });
      }

      const existing = await storage.getUserByUsername(username);
      if (existing) {
        return res.status(400).json({ message: "اسم المستخدم موجود مسبقاً" });
      }

      const userCount = await storage.getUserCount();
      if (userCount > 0) {
        return res.status(403).json({ message: "التسجيل مغلق - يوجد مسؤول مسجل" });
      }

      const hashedPassword = await hashPassword(password);
      const user = await storage.createUser({ username, password: hashedPassword });
      req.session.userId = user.id;
      req.session.save((err) => {
        if (err) {
          return res.status(500).json({ message: "خطأ في حفظ الجلسة" });
        }
        res.json({ id: user.id, username: user.username, role: user.role });
      });
    } catch (err) {
      res.status(500).json({ message: "خطأ في الخادم" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await storage.getUserByUsername(username);
      if (!user || !(await comparePasswords(password, user.password))) {
        return res.status(401).json({ message: "بيانات الدخول غير صحيحة" });
      }
      req.session.userId = user.id;
      req.session.save((err) => {
        if (err) {
          return res.status(500).json({ message: "خطأ في حفظ الجلسة" });
        }
        res.json({ id: user.id, username: user.username, role: user.role });
      });
    } catch (err) {
      res.status(500).json({ message: "خطأ في الخادم" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy(() => {
      res.json({ message: "تم تسجيل الخروج" });
    });
  });

  app.get("/api/auth/me", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ message: "غير مسجل" });
    }
    const user = await storage.getUser(req.session.userId);
    if (!user) {
      return res.status(401).json({ message: "المستخدم غير موجود" });
    }
    res.json({ id: user.id, username: user.username, role: user.role });
  });

  app.get("/api/products", async (_req, res) => {
    const products = await storage.getProducts();
    res.json(products);
  });

  app.post("/api/products", requireAuth, async (req, res) => {
    try {
      const parsed = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(parsed);
      res.json(product);
    } catch (err: any) {
      res.status(400).json({ message: err.message || "بيانات غير صالحة" });
    }
  });

  app.patch("/api/products/:id", requireAuth, async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const partial = insertProductSchema.partial().parse(req.body);
      const product = await storage.updateProduct(id, partial);
      if (!product) {
        return res.status(404).json({ message: "المنتج غير موجود" });
      }
      res.json(product);
    } catch (err: any) {
      res.status(400).json({ message: err.message || "بيانات غير صالحة" });
    }
  });

  app.delete("/api/products/:id", requireAuth, async (req, res) => {
    const id = parseInt(req.params.id);
    await storage.deleteProduct(id);
    res.json({ message: "تم الحذف" });
  });

  app.get("/api/seller-submissions", requireAuth, async (_req, res) => {
    const submissions = await storage.getSellerSubmissions();
    res.json(submissions);
  });

  app.post("/api/seller-submissions", async (req, res) => {
    try {
      const parsed = insertSellerSubmissionSchema.parse(req.body);
      const submission = await storage.createSellerSubmission(parsed);
      res.json(submission);
    } catch (err: any) {
      res.status(400).json({ message: err.message || "بيانات غير صالحة" });
    }
  });

  app.get("/api/service-requests", requireAuth, async (_req, res) => {
    const requests = await storage.getServiceRequests();
    res.json(requests);
  });

  app.post("/api/service-requests", async (req, res) => {
    try {
      const parsed = insertServiceRequestSchema.parse(req.body);
      const request = await storage.createServiceRequest(parsed);
      res.json(request);
    } catch (err: any) {
      res.status(400).json({ message: err.message || "بيانات غير صالحة" });
    }
  });

  return httpServer;
}
