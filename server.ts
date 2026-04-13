import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "PrimeEstate API is running" });
  });

  // Contact Form Submission
  app.post("/api/contact", async (req, res) => {
    const { name, email, phone, message } = req.body;
    
    // In a real app, you'd store this in Firestore here too
    // For now, let's simulate the email notification
    console.log("New Inquiry:", { name, email, phone, message });

    try {
      // Mock email sending (requires SMTP config in .env)
      if (process.env.SMTP_USER && process.env.SMTP_PASS) {
        const transporter = nodemailer.createTransport({
          service: 'gmail',
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
          }
        });

        await transporter.sendMail({
          from: `"PrimeEstate" <${process.env.SMTP_USER}>`,
          to: email, // Send confirmation to user
          subject: "Inquiry Received - PrimeEstate",
          text: `Hi ${name}, thank you for your inquiry. We will get back to you soon.`
        });
      }

      res.status(200).json({ success: true, message: "Your inquiry has been submitted successfully" });
    } catch (error) {
      console.error("Email Error:", error);
      res.status(500).json({ success: false, message: "Failed to send confirmation email" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
