import { NextRequest, NextResponse } from "next/server";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

interface ContactPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePayload(body: unknown): {
  data?: ContactPayload;
  error?: string;
} {
  if (!body || typeof body !== "object") {
    return { error: "Invalid request payload." };
  }

  const record = body as Record<string, unknown>;
  const fullName =
    typeof record.fullName === "string" ? record.fullName.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const subject =
    typeof record.subject === "string" ? record.subject.trim() : "";
  const message =
    typeof record.message === "string" ? record.message.trim() : "";

  if (fullName.length < 2 || fullName.length > 120) {
    return { error: "Full name must be between 2 and 120 characters." };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return { error: "Please enter a valid email address." };
  }
  if (subject.length < 2 || subject.length > 160) {
    return { error: "Subject must be between 2 and 160 characters." };
  }
  if (message.length < 10 || message.length > 2000) {
    return { error: "Message must be between 10 and 2000 characters." };
  }

  return {
    data: {
      fullName,
      email: email.toLowerCase(),
      subject,
      message,
    },
  };
}

export async function POST(request: NextRequest) {
  if (!isSupabaseConfigured) {
    return NextResponse.json(
      { error: "Contact service is not configured on the server." },
      { status: 500 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const validated = validatePayload(body);
  if (!validated.data) {
    return NextResponse.json(
      { error: validated.error ?? "Invalid form input." },
      { status: 400 }
    );
  }

  try {
    const { error } = await supabase.from("portfolio_messages").insert({
      full_name: validated.data.fullName,
      email: validated.data.email,
      subject: validated.data.subject,
      message: validated.data.message,
    });

    if (error) {
      if (
        error.message.includes("portfolio_messages") ||
        error.code === "PGRST205" ||
        error.code === "42P01"
      ) {
        return NextResponse.json(
          {
            error:
              "Database table 'portfolio_messages' is not initialized yet. Please run supabase/portfolio_messages.sql in your Supabase SQL Editor.",
          },
          { status: 503 }
        );
      }

      return NextResponse.json(
        { error: "Unable to save your message right now. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your message has been sent successfully.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unexpected server error while submitting your message." },
      { status: 500 }
    );
  }
}
