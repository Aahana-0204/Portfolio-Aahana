/**
 * AAHANA SHUKLA — PORTFOLIO BACKEND
 * Express server for contact form & static file serving
 *
 * Setup:
 *  1. cd server && npm install
 *  2. cp .env.example .env  →  fill in your credentials
 *  3. node server.js
 */

require("dotenv").config();
const express    = require("express");
const cors       = require("cors");
const nodemailer = require("nodemailer");
const path       = require("path");

const app  = express();
const PORT = process.env.PORT || 3000;

/* ── MIDDLEWARE ─────────────────────────────────────────────── */
app.use(cors({ origin: process.env.ALLOWED_ORIGIN || "*" }));
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// Serve portfolio static files from parent directory
app.use(express.static(path.join(__dirname, "..")));

/* ── NODEMAILER TRANSPORTER ─────────────────────────────────── */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,  // your Gmail
    pass: process.env.EMAIL_PASS,  // Gmail App Password (not regular password)
  },
});

/* ── HEALTH CHECK ───────────────────────────────────────────── */
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Aahana Portfolio API is running 🚀" });
});

/* ── CONTACT FORM ENDPOINT ──────────────────────────────────── */
app.post("/api/contact", async (req, res) => {
  try {
    const { user_name, user_email, subject, message } = req.body;

    // Basic validation
    if (!user_name || !user_email || !subject || !message) {
      return res.status(400).json({ success: false, message: "All fields are required." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(user_email)) {
      return res.status(400).json({ success: false, message: "Invalid email address." });
    }
    if (message.length > 2000) {
      return res.status(400).json({ success: false, message: "Message too long (max 2000 chars)." });
    }

    const mailOptions = {
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to:   process.env.EMAIL_RECEIVER || "aahanashukla54@gmail.com",
      replyTo: user_email,
      subject: `[Portfolio] ${subject} — from ${user_name}`,
      html: `
        <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;background:#0a0f23;color:#f1f5f9;padding:32px;border-radius:12px;">
          <h2 style="color:#a78bfa;margin-bottom:24px;">New Contact Form Submission 🚀</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr><td style="padding:10px 0;color:#94a3b8;width:120px">Name:</td><td style="color:#f1f5f9;font-weight:600">${user_name}</td></tr>
            <tr><td style="padding:10px 0;color:#94a3b8">Email:</td><td style="color:#22d3ee"><a href="mailto:${user_email}" style="color:#22d3ee">${user_email}</a></td></tr>
            <tr><td style="padding:10px 0;color:#94a3b8">Subject:</td><td style="color:#f1f5f9">${subject}</td></tr>
          </table>
          <div style="margin-top:24px;padding:20px;background:rgba(255,255,255,0.04);border-radius:8px;border-left:3px solid #8b5cf6;">
            <p style="color:#94a3b8;margin-bottom:10px;font-size:0.85rem;">MESSAGE:</p>
            <p style="color:#f1f5f9;line-height:1.7;white-space:pre-wrap;">${message}</p>
          </div>
          <p style="margin-top:24px;color:#64748b;font-size:0.8rem;">Sent from Aahana Shukla's Portfolio — aahana-portfolio</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: "Email sent successfully!" });

  } catch (error) {
    console.error("Contact form error:", error.message);
    res.status(500).json({ success: false, message: "Failed to send email. Please try again later." });
  }
});

/* ── FALLBACK — serve index.html for SPA ────────────────────── */
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "index.html"));
});

/* ── START SERVER ───────────────────────────────────────────── */
app.listen(PORT, () => {
  console.log(`\n🚀 Aahana Portfolio server running on http://localhost:${PORT}`);
  console.log(`📧 Contact API: http://localhost:${PORT}/api/contact`);
  console.log(`❤️  Health:     http://localhost:${PORT}/api/health\n`);
});
