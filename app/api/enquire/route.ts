export const runtime = "nodejs";

import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

type EnquiryPayload = {
  name: string;
  email: string;
  message?: string;
  services?: string[];
};

export async function POST(req: Request) {
  let payload: EnquiryPayload;

  try {
    payload = (await req.json()) as EnquiryPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }

  const name = payload.name?.trim();
  const email = payload.email?.trim();
  const message = payload.message?.trim() || "—";
  const services = Array.isArray(payload.services)
    ? payload.services
    : [];

  if (!name || !email) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }

  // ⚡ Respond immediately — do NOT await SMTP
  const response = NextResponse.json({ success: true });

  // 🔁 Background processing (non-blocking)
  queueMicrotask(async () => {
    try {
      const transporter = nodemailer.createTransport({
        host: "smtpout.secureserver.net",
        port: 465,
        secure: true,
        auth: {
          user: "contact@ntekx.com",
          pass: process.env.EMAIL_PASSWORD,
        },
      });

      await transporter.sendMail({
        from: `"NTEKX Website" <contact@ntekx.com>`,
        to: "contact@ntekx.com",
        replyTo: email,
        subject: "New Enquiry — NTEKX",
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6;">
            <h2>New Enquiry</h2>

            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>

            <p><strong>Areas of Interest:</strong></p>
            <ul>
              ${
                services.length
                  ? services.map((s) => `<li>${s}</li>`).join("")
                  : "<li>Not specified</li>"
              }
            </ul>

            <p><strong>Message:</strong></p>
            <p>${message}</p>
          </div>
        `,
      });
    } catch (err) {
      console.error("Enquiry email background failure:", err);
    }
  });

  return response;
}
