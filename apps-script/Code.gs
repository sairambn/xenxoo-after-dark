/**
 * Xenzo 2.O — Automatic Google Drive Pass Saver & Sheet Logger
 *
 * Pre-configured for folder: "Xenzo 2.O Passes"
 * Folder URL: https://drive.google.com/drive/folders/1G8RtOdj61oMaeLSF4fe9zaubhOAzLL9w
 *
 * SETUP (takes ~60 seconds):
 * 1. Go to https://script.google.com/ -> New project -> paste this file.
 * 2. Click Deploy -> New deployment -> Select type: "Web app".
 * 3. Execute as: "Me" | Who has access: "Anyone".
 * 4. Click Deploy, authorize Drive/Sheets once, and copy the Web App URL.
 * 5. Paste that URL into `CLOUD_CONFIG.driveEndpoint` in `js/data.js`.
 */

var FOLDER_ID = '1G8RtOdj61oMaeLSF4fe9zaubhOAzLL9w';
var LOG_SHEET_NAME = 'Xenzo 2.O Pass Log';
var MAX_PNG_BYTES = 5 * 1024 * 1024; // 5 MB safety limit

function getOrCreateLogSheet(folder) {
  var existing = folder.getFilesByName(LOG_SHEET_NAME);
  if (existing.hasNext()) {
    return SpreadsheetApp.openById(existing.next().getId()).getSheets()[0];
  }
  var ss = SpreadsheetApp.create(LOG_SHEET_NAME);
  var sheet = ss.getSheets()[0];
  sheet.appendRow([
    'Timestamp',
    'Type',
    'Pass ID',
    'Name',
    'Events',
    'Email',
    'Phone',
    'College',
    'Department',
    'Year',
    'Team',
    'Teammates',
    'Drive File URL',
  ]);
  sheet.setFrozenRows(1);
  // Move sheet into the Xenzo 2.O Passes folder
  var sheetFile = DriveApp.getFileById(ss.getId());
  folder.addFile(sheetFile);
  DriveApp.getRootFolder().removeFile(sheetFile);
  return sheet;
}

function sanitizeFilePart(str) {
  return String(str || 'guest')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32) || 'guest';
}

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonOut({
    ok: true,
    service: 'Xenzo 2.O Drive Pass Saver',
    folderId: FOLDER_ID,
  });
}

function doPost(e) {
  try {
    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    var passId = String(data.passId || '').toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 12);
    if (!passId) {
      return jsonOut({ ok: false, error: 'Missing passId' });
    }

    var folder = DriveApp.getFolderById(FOLDER_ID);
    var fileId = '';
    var driveUrl = '';

    // Save PNG pass image to Google Drive if provided
    if (data.pngBase64 && typeof data.pngBase64 === 'string') {
      var cleanB64 = data.pngBase64.replace(/^data:image\/png;base64,/, '');
      var bytes = Utilities.base64Decode(cleanB64);
      if (bytes.length > MAX_PNG_BYTES) {
        return jsonOut({ ok: false, error: 'Image too large' });
      }
      var safeName = sanitizeFilePart(data.holderName || data.name);
      var fileName = passId + '_' + safeName + '.png';
      var blob = Utilities.newBlob(bytes, 'image/png', fileName);

      // Update existing pass file for same Pass ID if present, else create new
      var dupes = folder.getFilesByName(fileName);
      var file = dupes.hasNext()
        ? (function (f) { f.setTrashed(true); return folder.createFile(blob); })(dupes.next())
        : folder.createFile(blob);

      file.setDescription('Xenzo 2.O Pass · ' + passId + ' · ' + (data.holderName || data.name || ''));
      fileId = file.getId();
      driveUrl = file.getUrl();
    }

    // Append row to organizer log sheet inside the same folder
    var sheet = getOrCreateLogSheet(folder);
    var eventList = Array.isArray(data.eventTitles)
      ? data.eventTitles.join(', ')
      : String(data.events || '');

    sheet.appendRow([
      new Date(),
      String(data.type || 'pass'),
      passId,
      String(data.holderName || data.name || ''),
      eventList,
      String(data.email || ''),
      String(data.phone || ''),
      String(data.college || ''),
      String(data.department || ''),
      String(data.year || ''),
      String(data.team || ''),
      String(data.teammates || ''),
      driveUrl,
    ]);

    return jsonOut({
      ok: true,
      passId: passId,
      fileId: fileId,
      driveUrl: driveUrl,
    });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}
