/**
 * Google Apps Script webhook for website enquiries.
 *
 * SETUP (about 5 minutes):
 * 1. Create a new Google Sheet. Name it "Medical tourism leads".
 * 2. In the Sheet, open Extensions > Apps Script.
 * 3. Delete the sample code, paste this whole file, and save.
 * 4. Change SHARED_SECRET below to a long random value. Use the same value for
 *    GOOGLE_SHEETS_WEBHOOK_SECRET in .env.local and in Vercel.
 * 5. Click Deploy > New deployment > Select type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 *    Then click Deploy and allow access when Google asks.
 * 6. Copy the Web app URL (it ends with /exec). Put it in
 *    GOOGLE_SHEETS_WEBHOOK_URL.
 *
 * To test: open the /exec URL in a browser. You should see:
 * {"ok":true,"message":"Enquiry webhook is running."}
 */

const SHEET_NAME = "Leads";
const SHARED_SECRET = ""; // Paste the same value as GOOGLE_SHEETS_WEBHOOK_SECRET.

const HEADERS = [
  "Submitted at (UTC)",
  "Lead ID",
  "Full name",
  "Country",
  "Email",
  "Phone",
  "WhatsApp",
  "Treatment",
  "Condition description",
  "Preferred contact",
  "Best time to contact",
  "Consent",
  "Source",
];

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Empty request" });
    }

    const body = JSON.parse(e.postData.contents);

    // Reject calls that do not know the shared secret.
    if (SHARED_SECRET && body.secret !== SHARED_SECRET) {
      return jsonResponse({ ok: false, error: "Unauthorized" });
    }

    const lead = body.lead;
    if (!lead || !lead.fullName || !lead.email) {
      return jsonResponse({ ok: false, error: "Missing required fields" });
    }

    // Lock prevents two enquiries from creating the header row at the same time.
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = getOrCreateSheet();
      sheet.appendRow([
        safeCell(lead.submittedAt),
        safeCell(lead.id),
        safeCell(lead.fullName),
        safeCell(lead.country),
        safeCell(lead.email),
        safeCell(lead.phone),
        safeCell(lead.whatsapp),
        safeCell(lead.treatment),
        safeCell(lead.description),
        safeCell(lead.preferredContact),
        safeCell(lead.bestTime),
        safeCell("Yes"),
        safeCell(lead.source || "website"),
      ]);
    } finally {
      lock.releaseLock();
    }

    return jsonResponse({ ok: true });
  } catch (error) {
    console.error(error);
    return jsonResponse({ ok: false, error: "Server error" });
  }
}

function doGet() {
  return jsonResponse({ ok: true, message: "Enquiry webhook is running." });
}

function getOrCreateSheet() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold").setBackground("#e6f5f3");
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(9, 360); // Wider column for the condition description.
  }

  return sheet;
}

/**
 * Stops a value that starts with =, +, - or @ from being treated as a formula
 * by Google Sheets (formula injection). A leading apostrophe keeps it as text.
 */
function safeCell(value) {
  const text = value === null || value === undefined ? "" : String(value);
  return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
