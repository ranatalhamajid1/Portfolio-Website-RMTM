import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().optional(),
  message: z.string().min(10),
});

// To go live: `npm install resend`, set RESEND_API_KEY in your environment,
// and uncomment the Resend call below with your verified sending domain.
export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { name, email, subject, message } = parsed.data;

  if (!process.env.RESEND_API_KEY) {
    // No email provider configured yet — log server-side so the submission
    // isn't silently lost during local development.
    console.log("New contact form submission:", { name, email, subject, message });
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    // Example Resend integration:
    // const { Resend } = await import("resend");
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "Portfolio <hello@yourdomain.com>",
    //   to: "talhamajid404@gmail.com",
    //   replyTo: email,
    //   subject: subject ? `New inquiry: ${subject}` : "New portfolio inquiry",
    //   text: `From: ${name} <${email}>\n\n${message}`,
    // });
    return NextResponse.json({ ok: true, delivered: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
