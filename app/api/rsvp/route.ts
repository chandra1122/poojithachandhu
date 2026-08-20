import { google } from "googleapis";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type RsvpPayload = {
  fullName?: string;
  email?: string;
  eventId?: string;
  attendance?: "yes" | "no";
  partySize?: string;
  guestNames?: string;
  kidsCount?: string;
};

function safeText(value: unknown, max = 500) {
  if (typeof value !== "string") {
    return "";
  }
  return value.trim().slice(0, max);
}

function toBoundedInt(value: unknown, fallback: number, min: number, max: number) {
  const parsed = Number.parseInt(String(value ?? ""), 10);
  if (Number.isNaN(parsed)) {
    return fallback;
  }
  return Math.min(max, Math.max(min, parsed));
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RsvpPayload;

    const fullName = safeText(body.fullName, 120);
    const email = safeText(body.email, 120);
    const eventId = safeText(body.eventId, 120) || "Family Reunion 2026";
    const attendance = body.attendance === "no" ? "no" : "yes";
    const partySize = toBoundedInt(body.partySize, 1, 1, 20);
    const kidsCount = toBoundedInt(body.kidsCount, 0, 0, 20);
    const guestNames = safeText(body.guestNames, 300);

    if (!fullName || !email) {
      return NextResponse.json(
        { error: "Name and email are required." },
        { status: 400 }
      );
    }

    const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
    const worksheetName = process.env.GOOGLE_SHEETS_WORKSHEET_NAME || "RSVP";
    const clientEmail = process.env.GOOGLE_SHEETS_CLIENT_EMAIL;
    const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, "\n");

    if (!spreadsheetId || !clientEmail || !privateKey) {
      return NextResponse.json(
        {
          error:
            "Google Sheets is not configured. Set required environment variables.",
        },
        { status: 500 }
      );
    }

    if (
      !privateKey.includes("BEGIN PRIVATE KEY") ||
      !privateKey.includes("END PRIVATE KEY")
    ) {
      return NextResponse.json(
        {
          error:
            "GOOGLE_SHEETS_PRIVATE_KEY is invalid. Use the full private_key value from your service-account JSON (including BEGIN/END PRIVATE KEY lines).",
        },
        { status: 500 }
      );
    }

    const auth = new google.auth.JWT({
      email: clientEmail,
      key: privateKey,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });

    const sheets = google.sheets({ version: "v4", auth });

    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: `${worksheetName}!A:H`,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [
          [
            new Date().toISOString(),
            eventId,
            fullName,
            email,
            attendance,
            partySize,
            guestNames,
            kidsCount,
          ],
        ],
      },
    });

    return NextResponse.json({ message: "Your RSVP has been submitted." });
  } catch (error) {
    const details = error instanceof Error ? error.message : "Unknown error";
    if (details.includes("Unable to parse range")) {
      return NextResponse.json(
        {
          error:
            "Failed to save RSVP. Worksheet name is invalid or missing. Create the sheet tab and set GOOGLE_SHEETS_WORKSHEET_NAME to the exact tab name.",
        },
        { status: 500 }
      );
    }

    if (details.includes("DECODER routines") || details.includes("PEM")) {
      return NextResponse.json(
        {
          error:
            "Failed to save RSVP. Your GOOGLE_SHEETS_PRIVATE_KEY appears malformed. Paste the exact private_key from your Google service-account JSON and keep escaped newline characters (\\n).",
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: `Failed to save RSVP. ${details}` },
      { status: 500 }
    );
  }
}