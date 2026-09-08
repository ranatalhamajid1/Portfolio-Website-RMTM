import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json({ status: "Contact API is operational" });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid input", details: parsed.error.format() },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = parsed.data;

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    if (!emailUser || !emailPass) {
      console.warn("EMAIL_USER or EMAIL_PASS is not configured in .env.local.");
      console.log("Contact form submission logged:", { name, email, subject, message });
      return NextResponse.json(
        {
          ok: false,
          error: "Email service is not configured yet. Please set EMAIL_USER and EMAIL_PASS in .env.local",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    const mailOptions = {
      from: `"${name}" <${emailUser}>`,
      to: emailUser,
      replyTo: email,
      subject: subject
        ? `[Portfolio Inquiry] ${subject} - from ${name}`
        : `[Portfolio Inquiry] New message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || "N/A"}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #222; max-width: 600px; padding: 24px; border: 1px solid #eaeaea; border-radius: 12px; background-color: #ffffff;">
          <h2 style="color: #bfa15f; border-bottom: 2px solid #bfa15f; padding-bottom: 12px; margin-top: 0;">New Portfolio Inquiry</h2>
          <p><strong>From:</strong> ${name} (<a href="mailto:${email}">${email}</a>)</p>
          <p><strong>Project / Subject:</strong> ${subject || "General Inquiry"}</p>
          <hr style="border: none; border-top: 1px solid #eaeaea; margin: 20px 0;" />
          <h3 style="color: #444; margin-bottom: 8px;">Message:</h3>
          <p style="white-space: pre-wrap; background: #f7f7f8; padding: 16px; border-radius: 8px; color: #333; font-size: 15px;">${message}</p>
          <hr style="border: none; border-top: 1px solid #eaeaea; margin: 20px 0;" />
          <p style="font-size: 12px; color: #888;">You can reply directly to this email to respond to ${name}.</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ ok: true, delivered: true });
  } catch (err: unknown) {
    console.error("Failed to send contact email:", err);
    const errorMessage = err instanceof Error ? err.message : "Failed to send email";
    return NextResponse.json(
      { ok: false, error: errorMessage },
      { status: 500 }
    );
  }
}
