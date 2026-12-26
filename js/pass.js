/**
 * Xenzo 2.O — Editorial 1080×1920 Instagram Story Pass Generator
 * Obsidian Ink · Mustang Crimson · Antique Brass · Aged Bone Paper
 */

import { ALL_EVENTS, FEST_CONFIG, assetUrl } from './data.js';

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function generatePassBlob(holderName, pickedIds, passId = '') {
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas not supported');

  try {
    await document.fonts.ready;
  } catch {
    // proceed with system fallbacks
  }

  // Obsidian background
  ctx.fillStyle = '#0d0c0a';
  ctx.fillRect(0, 0, W, H);

  // Subtle vertical hairline grid
  ctx.strokeStyle = 'rgba(207, 160, 74, 0.06)';
  ctx.lineWidth = 1;
  for (let x = 90; x < W; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, H);
    ctx.stroke();
  }

  // Outer card stub
  const cx = 78;
  const cy = 128;
  const cw = W - cx * 2;
  const ch = H - cy * 2;

  ctx.fillStyle = '#f1e9d6';
  ctx.fillRect(cx, cy, cw, ch);

  // Top obsidian photo masthead
  const headH = 540;
  ctx.fillStyle = '#0d0c0a';
  ctx.fillRect(cx, cy, cw, headH);

  // Crimson editorial diagonal slash behind Mustang
  ctx.save();
  ctx.beginPath();
  ctx.rect(cx, cy, cw, headH);
  ctx.clip();
  ctx.fillStyle = 'rgba(184, 29, 36, 0.22)';
  ctx.beginPath();
  ctx.moveTo(cx + cw * 0.42, cy);
  ctx.lineTo(cx + cw, cy);
  ctx.lineTo(cx + cw, cy + headH);
  ctx.lineTo(cx + cw * 0.2, cy + headH);
  ctx.closePath();
  ctx.fill();

  // Giant ghost 2.O watermark
  ctx.fillStyle = 'rgba(241, 233, 214, 0.06)';
  ctx.font = '900 360px "Big Shoulders Display", Impact, sans-serif';
  ctx.fillText('2.O', cx + cw - 390, cy + 290);

  // Mustang cutout hero inside ticket header
  try {
    const car = await loadImage(assetUrl('art/mustang.png'));
    const carW = cw - 80;
    const carH = car.height * (carW / car.width);
    ctx.drawImage(car, cx + 40, cy + headH - carH - 22, carW, carH);
  } catch {
    // Graceful fallback if image blocked
  }

  // Hairline & masthead title
  ctx.fillStyle = '#cfa04a';
  ctx.font = '500 22px "IBM Plex Mono", monospace';
  const headerStamp = passId ? `PASS ${passId}  //  FAN PASS` : 'FAN PASS  //  NOT AN ENTRY TICKET';
  ctx.fillText(headerStamp, cx + 46, cy + 56);

  ctx.fillStyle = '#f1e9d6';
  ctx.font = '900 144px "Big Shoulders Display", Impact, sans-serif';
  ctx.fillText(FEST_CONFIG.name, cx + 44, cy + 186);
  ctx.restore();

  // Brass top rule separating masthead from bone paper stub
  ctx.fillStyle = '#cfa04a';
  ctx.fillRect(cx, cy + headH, cw, 6);
  ctx.fillStyle = '#b81d24';
  ctx.fillRect(cx, cy + headH + 6, cw * 0.34, 4);

  // Holder Name
  let y = cy + headH + 86;
  ctx.fillStyle = '#6f6556';
  ctx.font = '500 20px "IBM Plex Mono", monospace';
  ctx.fillText('ISSUED TO', cx + 48, y - 34);

  const displayName = (holderName || '').trim().toUpperCase() || 'YOUR NAME';
  ctx.fillStyle = '#0d0c0a';
  ctx.font = '900 96px "Big Shoulders Display", Impact, sans-serif';
  const nameLines = wrapText(ctx, displayName, cw - 96).slice(0, 2);
  for (const line of nameLines) {
    ctx.fillText(line, cx + 48, y + 36);
    y += 84;
  }

  y += 22;
  ctx.fillStyle = '#3b342b';
  ctx.font = '800 28px "Big Shoulders Display", sans-serif';
  ctx.fillText(
    `${FEST_CONFIG.timing.toUpperCase()}  ·  ${(FEST_CONFIG.date || 'DATE TBA').toUpperCase()}`,
    cx + 48,
    y
  );
  y += 32;
  ctx.fillStyle = '#6f6556';
  ctx.font = '500 20px "Instrument Sans", system-ui, sans-serif';
  ctx.fillText(FEST_CONFIG.department, cx + 48, y);

  y += 44;
  // Perforated stub line + punch holes
  ctx.save();
  ctx.strokeStyle = '#9c907b';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(cx + 34, y);
  ctx.lineTo(cx + cw - 34, y);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#0d0c0a';
  ctx.beginPath();
  ctx.arc(cx, y, 22, -Math.PI / 2, Math.PI / 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(cx + cw, y, 22, Math.PI / 2, (Math.PI * 3) / 2);
  ctx.fill();

  y += 58;
  const missions = ALL_EVENTS.filter((ev) => pickedIds.includes(ev.id));
  ctx.fillStyle = '#0d0c0a';
  ctx.font = '500 21px "IBM Plex Mono", monospace';
  ctx.fillText(`SELECTED MISSIONS [${String(missions.length).padStart(2, '0')}]`, cx + 48, y);
  y += 34;

  if (missions.length === 0) {
    ctx.fillStyle = '#6f6556';
    ctx.font = '500 26px "DM Sans", sans-serif';
    ctx.fillText('Pick missions on the site to stamp your pass.', cx + 48, y + 36);
  } else {
    const maxShow = Math.min(missions.length, 8);
    for (let i = 0; i < maxShow; i += 1) {
      const ev = missions[i];
      const isShow = ev.type === 'Non-Technical';
      const idxLabel = String(ALL_EVENTS.findIndex((x) => x.id === ev.id) + 1).padStart(2, '0');

      // Hairline row divider
      ctx.fillStyle = 'rgba(13, 12, 10, 0.16)';
      ctx.fillRect(cx + 48, y, cw - 96, 1);

      ctx.fillStyle = isShow ? '#b81d24' : '#1d4b75';
      ctx.font = '500 22px "IBM Plex Mono", monospace';
      ctx.fillText(idxLabel, cx + 48, y + 43);

      ctx.fillStyle = '#0d0c0a';
      ctx.font = '800 36px "Big Shoulders Display", sans-serif';
      const titleText = ev.title.length > 34 ? `${ev.title.slice(0, 32)}…` : ev.title;
      ctx.fillText(titleText.toUpperCase(), cx + 98, y + 45);

      ctx.fillStyle = isShow ? '#b81d24' : '#1d4b75';
      ctx.font = '500 18px "IBM Plex Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(isShow ? 'CULTURE' : 'TECH', cx + cw - 48, y + 42);
      ctx.textAlign = 'left';

      y += 64;
    }
    ctx.fillStyle = 'rgba(13, 12, 10, 0.16)';
    ctx.fillRect(cx + 48, y, cw - 96, 1);
    if (missions.length > maxShow) {
      ctx.fillStyle = '#6f6556';
      ctx.font = '500 20px "IBM Plex Mono", monospace';
      ctx.fillText(`+ ${missions.length - maxShow} MORE MISSIONS`, cx + 48, y + 36);
    }
  }

  // Footer band
  const footH = 92;
  const footY = cy + ch - footH;
  ctx.fillStyle = '#0d0c0a';
  ctx.fillRect(cx, footY, cw, footH);

  ctx.fillStyle = '#cfa04a';
  ctx.font = '500 22px "IBM Plex Mono", monospace';
  ctx.fillText(FEST_CONFIG.instagramHandle.toUpperCase(), cx + 48, footY + 54);

  ctx.fillStyle = '#f1e9d6';
  ctx.font = '500 18px "IBM Plex Mono", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('JEPPIAAR ENGG. COLLEGE', cx + cw - 48, footY + 53);
  ctx.textAlign = 'left';

  // Crisp double-frame border
  ctx.strokeStyle = '#cfa04a';
  ctx.lineWidth = 4;
  ctx.strokeRect(cx, cy, cw, ch);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Could not generate image');
  return blob;
}

export async function downloadPassPng(holderName, pickedIds, passId = '') {
  const blob = await generatePassBlob(holderName, pickedIds, passId);
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const safeSlug =
    (holderName || 'my').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'my';
  const prefix = passId ? `${passId.toLowerCase()}-` : 'xenzo-2-o-pass-';
  link.href = url;
  link.download = `${prefix}${safeSlug}.png`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return blob;
}

export function buildPassShareText(holderName, pickedIds, passId = '') {
  const name = (holderName || '').trim();
  const missions = ALL_EVENTS.filter((ev) => pickedIds.includes(ev.id)).map(
    (ev) => `• ${ev.title} (${ev.type})`
  );
  const header = name ? `${name}’s Xenzo 2.O Pass` : 'My Xenzo 2.O Pass';
  return [
    header,
    passId ? `Pass ID: ${passId}` : '',
    FEST_CONFIG.department,
    `Timing: ${FEST_CONFIG.timing}`,
    '',
    missions.length ? missions.join('\n') : 'Picking my missions soon.',
    '',
    `Updates: ${FEST_CONFIG.instagramHandle} on Instagram`,
  ].filter(Boolean).join('\n');
}
