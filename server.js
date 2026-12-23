const express = require("express");
const { Resend } = require("resend");

const app = express();
const resend = new Resend(process.env.RESEND_API_KEY);

app.use(express.json({ limit: "20kb" }));
app.use(express.static("public"));

app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body || {};
  if (
    typeof name !== "string" || name.trim().length < 1 || name.length > 60 ||
    typeof email !== "string" || email.length > 120 ||
    !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) ||
    typeof message !== "string" || message.trim().length < 1 || message.length > 2000
  ) {
    return res.status(400).json({ error: "Please check the form and try again." });
  }

  if (!process.env.RESEND_API_KEY || !process.env.CONTACT_TO_EMAIL || !process.env.CONTACT_FROM_EMAIL) {
    return res.status(503).json({ error: "The contact form is not configured yet. Please try again later." });
  }

  try {
    await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL,
      to: [process.env.CONTACT_TO_EMAIL],
      replyTo: email.trim(),
      subject: `AFFAN website message from ${name.trim()}`,
      text: `Name: ${name.trim()}\\nEmail: ${email.trim()}\\n\\nMessage:\\n${message.trim()}`
    });
    return res.json({ ok: true });
  } catch (error) {
    console.error("Email delivery failed:", error);
    return res.status(502).json({ error: "The message could not be delivered right now. Please try again later." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`AFFAN website listening on ${port}`));
