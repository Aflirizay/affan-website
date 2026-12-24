const express = require("express");
const { Resend } = require("resend");

const app = express();
const { RESEND_API_KEY, CONTACT_TO_EMAIL } = process.env;
// Resend's shared test sender; it only delivers to the Resend account's own email address.
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";
// The Resend constructor throws without a key, so only create it when one is set.
const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

// The site is hosted on GitHub Pages, so its form posts here from another origin.
const ALLOWED_ORIGIN = "https://aflirizay.github.io";
app.use("/api", (req, res, next) => {
  res.set("Vary", "Origin");
  if (req.get("Origin") === ALLOWED_ORIGIN) {
    res.set("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
    res.set("Access-Control-Allow-Headers", "Content-Type");
  }
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.use(express.json({ limit: "20kb" }));
app.get("/", (req, res) => res.sendFile("index.html", { root: __dirname }));

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body || {};
  if (
    typeof name !== "string" || name.trim().length < 1 || name.length > 60 ||
    typeof email !== "string" || email.length > 120 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof message !== "string" || message.trim().length < 1 || message.length > 2000
  ) {
    return res.status(400).json({ error: "Please check the form and try again." });
  }

  if (!resend || !CONTACT_TO_EMAIL) {
    return res.status(503).json({ error: "The contact form is not configured yet. Please try again later." });
  }

  try {
    const { error } = await resend.emails.send({
      from: CONTACT_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],
      replyTo: email.trim(),
      subject: `AFFAN website message from ${name.trim().replace(/\s+/g, " ")}`,
      text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    });
    // Resend reports failures in the result instead of throwing.
    if (error) throw error;
    return res.json({ ok: true });
  } catch (error) {
    console.error("Email delivery failed:", error);
    return res.status(502).json({ error: "The message could not be delivered right now. Please try again later." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`AFFAN website listening on ${port}`));
