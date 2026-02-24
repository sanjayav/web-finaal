import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { name, email, company, phone, role, message } = body;

        if (!name || !email || !company) {
            return NextResponse.json(
                { error: "Name, email, and company are required." },
                { status: 400 }
            );
        }

        // Configure transporter — uses env vars so credentials stay out of code.
        // For local dev, set SMTP_HOST / SMTP_USER / SMTP_PASS in .env.local.
        // As a fallback the route still works with a gmail "app password" approach.
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || "smtp.gmail.com",
            port: Number(process.env.SMTP_PORT || 587),
            secure: process.env.SMTP_SECURE === "true",
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        const htmlBody = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0a0f0d; border-radius: 12px; overflow: hidden;">
        <div style="background: linear-gradient(135deg, #065f46, #0d9488); padding: 32px 40px;">
          <img src="https://aeiforo.co.uk/logo.png" alt="Aeiforo" style="height: 36px; margin-bottom: 16px;" onerror="this.style.display='none'" />
          <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700;">New Demo Request 🚀</h1>
          <p style="color: #a7f3d0; margin: 8px 0 0; font-size: 14px;">Someone wants to see Aeiforo in action</p>
        </div>
        <div style="padding: 32px 40px; background: #111827;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #6b7280; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; width: 120px;">Name</td>
              <td style="padding: 10px 0; color: #f9fafb; font-size: 15px; font-weight: 500;">${name}</td>
            </tr>
            <tr style="border-top: 1px solid #1f2937;">
              <td style="padding: 10px 0; color: #6b7280; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Email</td>
              <td style="padding: 10px 0;"><a href="mailto:${email}" style="color: #34d399; text-decoration: none; font-size: 15px;">${email}</a></td>
            </tr>
            <tr style="border-top: 1px solid #1f2937;">
              <td style="padding: 10px 0; color: #6b7280; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Company</td>
              <td style="padding: 10px 0; color: #f9fafb; font-size: 15px; font-weight: 500;">${company}</td>
            </tr>
            ${phone ? `
            <tr style="border-top: 1px solid #1f2937;">
              <td style="padding: 10px 0; color: #6b7280; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Phone</td>
              <td style="padding: 10px 0; color: #f9fafb; font-size: 15px;">${phone}</td>
            </tr>` : ""}
            ${role ? `
            <tr style="border-top: 1px solid #1f2937;">
              <td style="padding: 10px 0; color: #6b7280; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Role</td>
              <td style="padding: 10px 0; color: #f9fafb; font-size: 15px;">${role}</td>
            </tr>` : ""}
            ${message ? `
            <tr style="border-top: 1px solid #1f2937;">
              <td style="padding: 10px 0; color: #6b7280; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; vertical-align: top;">Message</td>
              <td style="padding: 10px 0; color: #d1d5db; font-size: 15px; line-height: 1.6;">${message}</td>
            </tr>` : ""}
          </table>
        </div>
        <div style="padding: 20px 40px; background: #0a0f0d; border-top: 1px solid #1f2937;">
          <p style="color: #4b5563; font-size: 12px; margin: 0; text-align: center;">
            This request was submitted via the Aeiforo website demo booking form • ${new Date().toLocaleString("en-GB", { timeZone: "Europe/London" })} GMT
          </p>
        </div>
      </div>
    `;

        await transporter.sendMail({
            from: `"Aeiforo Website" <${process.env.SMTP_USER}>`,
            to: "sanjay.venkatesh@aeiforo.co.uk",
            replyTo: email,
            subject: `Demo Request from ${name} at ${company}`,
            html: htmlBody,
            text: `New Demo Request\n\nName: ${name}\nEmail: ${email}\nCompany: ${company}${phone ? `\nPhone: ${phone}` : ""}${role ? `\nRole: ${role}` : ""}${message ? `\nMessage: ${message}` : ""}`,
        });

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error("[book-demo] Error sending email:", err);
        return NextResponse.json(
            { error: "Failed to send email. Please try again." },
            { status: 500 }
        );
    }
}
