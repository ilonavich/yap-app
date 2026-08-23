import { NextResponse } from "next/server";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const name = body.name?.trim();
    const email = body.email?.trim();
    const subject = body.subject?.trim() || "Kontaktanfrage YAP";
    const message = body.message?.trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, E-Mail und Nachricht sind erforderlich." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Bitte geben Sie eine gültige E-Mail-Adresse ein." },
        { status: 400 }
      );
    }

    if (message.length > 5000) {
      return NextResponse.json(
        { error: "Die Nachricht ist zu lang (max. 5000 Zeichen)." },
        { status: 400 }
      );
    }

    // TODO: E-Mail-Versand anbinden (z. B. Resend, SendGrid).
    // Bis dahin werden Anfragen serverseitig protokolliert.
    console.info("[YAP contact]", {
      name,
      email,
      subject,
      message,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Nachricht konnte nicht verarbeitet werden." },
      { status: 500 }
    );
  }
}
