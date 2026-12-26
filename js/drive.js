/**
 * Xenzo 2.O — Google Drive Auto-Save Client (via Apps Script Web App)
 *
 * Uses `Content-Type: text/plain;charset=utf-8` so browsers skip CORS preflight
 * against Google Apps Script Web Apps while still sending clean JSON.
 */

import { CLOUD_CONFIG } from './data.js';

export function isDriveConfigured() {
  return Boolean(CLOUD_CONFIG?.driveEndpoint && CLOUD_CONFIG.driveEndpoint.startsWith('https://'));
}

export function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

export async function savePassToDrive({
  type = 'pass',
  passId,
  holderName,
  events = [],
  eventTitles = [],
  pngBlob = null,
  email = '',
  phone = '',
  college = '',
  department = '',
  year = '',
  team = '',
  teammates = '',
}) {
  if (!isDriveConfigured()) return { ok: false, skipped: true };

  const pngBase64 = pngBlob ? await blobToDataUrl(pngBlob) : '';
  const payload = {
    type,
    passId,
    holderName,
    events,
    eventTitles,
    pngBase64,
    email,
    phone,
    college,
    department,
    year,
    team,
    teammates,
  };

  const res = await fetch(CLOUD_CONFIG.driveEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error(`Drive upload failed (${res.status})`);
  const data = await res.json();
  if (!data?.ok) throw new Error(data?.error || 'Drive upload failed');
  return data;
}
