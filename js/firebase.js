/**
 * Xenzo 2.O — Lazy-Loaded Firebase Firestore Client (Zero Initial Load Cost!)
 *
 * Uses the official Firebase v11 modular Web SDK from gstatic CDN, loaded only
 * when CLOUD_CONFIG.firebase is configured and a user saves a pass or submits
 * registration — so initial page load stays 0 KB extra.
 */

import { CLOUD_CONFIG } from './data.js';

const FIREBASE_VERSION = '11.6.0';
let dbPromise = null;

export function isFirebaseConfigured() {
  const cfg = CLOUD_CONFIG?.firebase;
  return Boolean(cfg && cfg.apiKey && cfg.projectId && cfg.appId);
}

async function getDb() {
  if (!isFirebaseConfigured()) return null;
  if (!dbPromise) {
    dbPromise = (async () => {
      const [{ initializeApp, getApps }, { getFirestore }] = await Promise.all([
        import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-app.js`),
        import(`https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-firestore.js`),
      ]);
      const app = getApps().length ? getApps()[0] : initializeApp(CLOUD_CONFIG.firebase);
      return getFirestore(app);
    })();
  }
  return dbPromise;
}

export async function savePassToFirestore({
  passId,
  holderName,
  events,
  eventTitles,
  driveUrl = '',
  driveFileId = '',
}) {
  const db = await getDb();
  if (!db) return { ok: false, skipped: true };

  const { doc, setDoc, serverTimestamp } = await import(
    `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-firestore.js`
  );

  // Matches strict firestore.rules schema for `passes/{passId}`
  await setDoc(doc(db, 'passes', passId), {
    passId,
    holderName: (holderName || 'Guest').trim().slice(0, 40) || 'Guest',
    events: events.slice(0, 12),
    eventTitles: eventTitles.slice(0, 12),
    driveUrl: (driveUrl || '').startsWith('https://drive.google.com/') ? driveUrl.slice(0, 300) : '',
    driveFileId: (driveFileId || '').slice(0, 120),
    createdAt: serverTimestamp(),
  });

  return { ok: true, passId };
}

export async function saveRegistrationToFirestore({
  passId,
  name,
  email,
  phone,
  college,
  department,
  year,
  events,
  eventTitles,
  team = '',
  teammates = '',
  driveUrl = '',
}) {
  const db = await getDb();
  if (!db) return { ok: false, skipped: true };

  const { collection, addDoc, serverTimestamp } = await import(
    `https://www.gstatic.com/firebasejs/${FIREBASE_VERSION}/firebase-firestore.js`
  );

  const safeDrive =
    (driveUrl || '').startsWith('https://drive.google.com/') ? driveUrl.slice(0, 300) : '';

  const ref = await addDoc(collection(db, 'registrations'), {
    passId,
    name: name.trim().slice(0, 80),
    email: email.trim().slice(0, 120),
    phone: phone.trim().slice(0, 15),
    college: college.trim().slice(0, 120),
    department: department.trim().slice(0, 80),
    year,
    events: events.slice(0, 12),
    eventTitles: eventTitles.slice(0, 12),
    team: (team || '').trim().slice(0, 60),
    teammates: (teammates || '').trim().slice(0, 300),
    driveUrl: safeDrive,
    createdAt: serverTimestamp(),
  });

  return { ok: true, id: ref.id, passId };
}
