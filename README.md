# Family RSVP Website

Advanced RSVP website built with Next.js, React, and Tailwind CSS.

## Tech Stack

- Next.js App Router + React
- Tailwind CSS
- API route that writes RSVP submissions to Google Sheets

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Copy environment file and fill values:

```bash
cp .env.example .env.local
```

3. Run app:

```bash
npm run dev
```

Open http://localhost:3000.

## Google Sheets Setup

1. Create a Google Cloud project.
2. Enable Google Sheets API.
3. Create a Service Account.
4. Create and download a Service Account key.
5. Share your Google Sheet with the Service Account email (Editor permission).
6. Create a worksheet tab named `RSVP` (or set your own name in env).

Required environment variables:

- `GOOGLE_SHEETS_SPREADSHEET_ID`
- `GOOGLE_SHEETS_WORKSHEET_NAME`
- `GOOGLE_SHEETS_CLIENT_EMAIL`
- `GOOGLE_SHEETS_PRIVATE_KEY`

## Suggested Sheet Columns

Create headers in row 1 for easy tracking:

`submitted_at, event_id, full_name, email, phone, attendance, party_size, guest_names, kids_count, dietary_notes, favorite_dish, travel_plan, song_request, message`

## Build and Lint

```bash
npm run lint
npm run build
```
