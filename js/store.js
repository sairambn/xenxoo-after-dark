/**
 * Xenzo 2.O — Lightweight Client State & Audio Store
 */

import { ALL_EVENTS } from './data.js';

const STORAGE_KEYS = {
  missions: 'xenzo-missions',
  passName: 'xenzo-pass-name',
  passId: 'xenzo-pass-id',
  lastDriveUrl: 'xenzo-last-drive-url',
  driveQueue: 'xenzo-drive-queue',
  muted: 'xenzo-sound-muted',
  introSeen: 'xx-intro',
};

const VALID_IDS = new Set(ALL_EVENTS.map((ev) => ev.id));

let toastSeq = 0;
let audioCtx = null;

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : raw;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Storage unavailable (private mode / quota)
  }
}

export function getPicked() {
  try {
    const parsed = JSON.parse(readStorage(STORAGE_KEYS.missions, '[]'));
    return Array.isArray(parsed) ? parsed.filter((id) => VALID_IDS.has(id)) : [];
  } catch {
    return [];
  }
}

export function setPicked(ids) {
  const clean = [...new Set(ids.filter((id) => VALID_IDS.has(id)))];
  writeStorage(STORAGE_KEYS.missions, JSON.stringify(clean));
  window.dispatchEvent(new CustomEvent('xenzo:missions', { detail: clean }));
  return clean;
}

export function togglePicked(id) {
  const current = getPicked();
  const adding = !current.includes(id);
  const next = adding ? [...current, id] : current.filter((x) => x !== id);
  setPicked(next);
  return { adding, next };
}

export function clearPicked() {
  return setPicked([]);
}

export function getPassName() {
  return readStorage(STORAGE_KEYS.passName, '');
}

export function setPassName(name) {
  writeStorage(STORAGE_KEYS.passName, name.slice(0, 28));
}

export function getOrCreatePassId() {
  const existing = readStorage(STORAGE_KEYS.passId, '');
  if (/^XZ2-[A-Z0-9]{6}$/.test(existing)) return existing;
  return rotatePassId();
}

export function rotatePassId() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  const buf = new Uint8Array(6);
  if (window.crypto?.getRandomValues) {
    window.crypto.getRandomValues(buf);
    for (let i = 0; i < 6; i += 1) code += alphabet[buf[i] % alphabet.length];
  } else {
    for (let i = 0; i < 6; i += 1) code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  const id = `XZ2-${code}`;
  writeStorage(STORAGE_KEYS.passId, id);
  return id;
}

export function getLastDriveUrl() {
  return readStorage(STORAGE_KEYS.lastDriveUrl, '');
}

export function setLastDriveUrl(url) {
  writeStorage(STORAGE_KEYS.lastDriveUrl, url || '');
}

export function getDriveQueue() {
  try {
    const parsed = JSON.parse(readStorage(STORAGE_KEYS.driveQueue, '[]'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function enqueueDriveItem(item) {
  const queue = getDriveQueue().filter((x) => x.passId !== item.passId);
  queue.push({ ...item, queuedAt: Date.now() });
  writeStorage(STORAGE_KEYS.driveQueue, JSON.stringify(queue.slice(-20)));
}

export function removeDriveQueueItem(passId) {
  const next = getDriveQueue().filter((x) => x.passId !== passId);
  writeStorage(STORAGE_KEYS.driveQueue, JSON.stringify(next));
}

export function isMuted() {
  return readStorage(STORAGE_KEYS.muted, '0') === '1';
}

export function setMuted(muted) {
  writeStorage(STORAGE_KEYS.muted, muted ? '1' : '0');
  window.dispatchEvent(new CustomEvent('xenzo:mute', { detail: muted }));
}

export function toggleMuted() {
  const next = !isMuted();
  setMuted(next);
  return next;
}

export function hasSeenIntro() {
  try {
    return sessionStorage.getItem(STORAGE_KEYS.introSeen) === '1';
  } catch {
    return false;
  }
}

export function markIntroSeen() {
  try {
    sessionStorage.setItem(STORAGE_KEYS.introSeen, '1');
  } catch {
    // ignore
  }
}

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function playMissionChime() {
  if (isMuted() || prefersReducedMotion()) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx || audioCtx.state === 'closed') {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    const notes = [262, 330, 392, 523, 659, 784];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const start = audioCtx.currentTime + Math.min(idx, 3) * 0.1;
      osc.type = 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.95);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + 1.0);
    });
  } catch {
    // Audio blocked or unsupported
  }
}

export function announceMissionPassed(note, { sound = true, title = 'Mission passed!' } = {}) {
  toastSeq += 1;
  window.dispatchEvent(
    new CustomEvent('xenzo:toast', {
      detail: { id: toastSeq, title, note },
    })
  );
  if (sound) playMissionChime();
}
