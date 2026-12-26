/**
 * Xenzo 2.O — Editorial Garage & Vintage Fest Catalogue
 */

import {
  ALL_EVENTS,
  COORDINATOR_PHONES,
  CREW_TEAMS,
  EVERYONE_CREW,
  FEST_CONFIG,
  MAP_PINS,
  NAV_LINKS,
  NON_TECHNICAL_EVENTS,
  PHOTO_CREW,
  PHOTO_MAP,
  SCHEDULE,
  TECHNICAL_EVENTS,
  artUrl,
  assetUrl,
  cleanName,
  crewUrl,
  getCrewDetails,
  getCrewRole,
  getCrewSortRank,
  getEventIndexLabel,
  getFactRows,
  getFaqs,
  thumbUrl,
} from './data.js?v=entry-fast-20261226d';
import { icon } from './icons.js';
import { isDriveConfigured, savePassToDrive } from './drive.js';
import { isFirebaseConfigured, savePassToFirestore, saveRegistrationToFirestore } from './firebase.js';
import { buildPassShareText, downloadPassPng, generatePassBlob } from './pass.js';
import {
  announceMissionPassed,
  clearPicked,
  enqueueDriveItem,
  getDriveQueue,
  getLastDriveUrl,
  getOrCreatePassId,
  getPassName,
  getPicked,
  hasSeenIntro,
  isMuted,
  markIntroSeen,
  prefersReducedMotion,
  removeDriveQueueItem,
  rotatePassId,
  setLastDriveUrl,
  setPassName,
  setPicked,
  toggleMuted,
  togglePicked,
} from './store.js';

const root = document.getElementById('root');

// ---------- Utilities ----------
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const smoothstep = (v, edge0, edge1) => {
  const t = clamp01((v - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function listFormat(items) {
  try {
    return new Intl.ListFormat('en-GB').format(items);
  } catch {
    return items.join(', ');
  }
}

function pictureMarkup(name, className, priority = '') {
  const eager = priority === 'high';
  const sourceAttr = eager ? 'srcset' : 'data-srcset';
  const imageAttr = eager ? 'src' : 'data-src';
  const priorityAttr = eager ? ' fetchpriority="high"' : ' loading="lazy" fetchpriority="low"';
  return `<picture>
    <source media="(max-width: 700px)" ${sourceAttr}="${artUrl(`s/${name}`)}">
    <img class="${className}" ${imageAttr}="${artUrl(name)}" alt="" decoding="async"${priorityAttr}>
  </picture>`;
}

function formatWordmark() {
  const parts = FEST_CONFIG.name.split(' ');
  if (parts.length >= 2) {
    return `${esc(parts[0])} <span>${esc(parts.slice(1).join(' '))}</span>`;
  }
  return esc(FEST_CONFIG.name);
}

// ---------- App State ----------
const state = {
  route: 'home',
  menuOpen: false,
  selectedPin: 'paper',
  eventFilter: 'All',
  eventSearch: '',
  crewFilter: 'Everyone',
  crewSearch: '',
  activeCrewList: [],
  activeCrewIndex: -1,
  regEvents: [],
  regStatus: 'idle',
  regError: '',
  draftForm: {
    name: '',
    email: '',
    phone: '',
    college: '',
    department: '',
    year: '',
    team: '',
    teammates: '',
  },
  showIntro: false,
  toastTimer: 0,
  cleanups: [],
};

function addCleanup(fn) {
  if (typeof fn === 'function') state.cleanups.push(fn);
}

function runCleanups() {
  while (state.cleanups.length) {
    const fn = state.cleanups.pop();
    try {
      fn();
    } catch {
      // ignore
    }
  }
}

function parseRoute() {
  const raw = window.location.hash.slice(1) || 'home';
  const [section = 'home', ...rest] = raw.split('-');
  const slug = rest.join('-');
  const event = ALL_EVENTS.find((ev) => ev.id === slug) || null;
  return { raw, section, slug, event };
}

// ---------- Reusable Components ----------
function renderPickButton(ev, extraClass = '') {
  const picked = getPicked().includes(ev.id);
  const cls = extraClass ? `pick ${extraClass}` : 'pick';
  return `<button type="button" class="${cls}" data-pick="${esc(ev.id)}" data-title="${esc(ev.title)}" aria-pressed="${picked}" aria-label="${picked ? 'Saved' : 'Save'} ${esc(ev.title)}">${icon(picked ? 'check' : 'star', 13)} <span>${picked ? 'Saved' : 'Save'}</span></button>`;
}

function renderFacts() {
  const { announced, pending } = getFactRows();
  let html = '';
  if (announced.length) {
    html += `<dl class="facts">${announced
      .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
      .join('')}</dl>`;
  }
  if (pending.length) {
    html += `<p class="soon">To be announced: ${esc(listFormat(pending))}.</p>`;
  }
  return html;
}

function renderEventList(events, { cards = false } = {}) {
  return `<ul class="list">${events
    .map((ev) => {
      const show = ev.type === 'Non-Technical';
      const idx = getEventIndexLabel(ev.id);
      const squad = ev.leads
        .map((lead) => {
          const file = PHOTO_MAP[cleanName(lead)];
          return file
            ? `<img src="${thumbUrl(file)}" alt="" loading="lazy" width="34" height="34">`
            : `<i>${esc(lead.charAt(0))}</i>`;
        })
        .join('');

      if (cards) {
        return `<li class="row${show ? ' show' : ''}">
          <a href="#event-${esc(ev.id)}">
            <div class="card-head">
              <div class="card-head-top">
                <span class="num">NO. ${idx}</span>
                <span class="tag ${show ? 'show' : 'tech'}">${show ? 'Culture' : 'Tech'}</span>
              </div>
              <strong>${esc(ev.title)}</strong>
            </div>
            <span class="what">${esc(ev.description)}</span>
            <div class="card-foot">
              <span class="squad" aria-hidden="true">${squad}</span>
              <span class="coord-count">${ev.leads.length} leads</span>
            </div>
          </a>
          ${renderPickButton(ev)}
        </li>`;
      }

      return `<li class="row${show ? ' show' : ''}">
        <a href="#event-${esc(ev.id)}">
          <span class="num">${idx}</span>
          <strong>${esc(ev.title)}</strong>
          <span class="what">${esc(ev.description)}</span>
          <span class="tag ${show ? 'show' : 'tech'}">${show ? 'Culture' : 'Tech'}</span>
        </a>
        ${renderPickButton(ev)}
      </li>`;
    })
    .join('')}</ul>`;
}

function renderTimetable() {
  return `<ol class="timetable">${SCHEDULE.map(
    (slot) => `<li>
      <time>${esc(slot.time)}</time>
      <p class="slot-title">${esc(slot.title)}</p>
      <p>${esc(slot.note)}</p>
    </li>`
  ).join('')}</ol>`;
}

function renderPersonFigure(name, file) {
  const { lead, text } = getCrewRole(name);
  const phone = COORDINATOR_PHONES[cleanName(name)] || '';
  const media = file
    ? `<img src="${thumbUrl(file)}" alt="" loading="lazy" width="400" height="500">`
    : `<span aria-hidden="true">${esc(name.charAt(0))}<small>Photo soon</small></span>`;

  return `<figure class="person${file ? '' : ' locked'}">
    <div class="mug">
      ${media}
      ${lead ? '<b class="boss">Lead</b>' : ''}
    </div>
    <figcaption>
      <strong>${esc(name)}</strong>
      <small>${esc(text)}</small>
      ${phone ? `<small class="coord-phone">${esc(phone)}</small>` : ''}
    </figcaption>
  </figure>`;
}

function getFilteredCrew() {
  const team = CREW_TEAMS.find((t) => t.name === state.crewFilter);
  const base = team
    ? team.members.map((name) => [name, PHOTO_MAP[cleanName(name)]])
    : [...EVERYONE_CREW];
  const query = state.crewSearch.trim().toLowerCase();
  const filtered = query
    ? base.filter(([name]) => {
        const role = getCrewRole(name).text.toLowerCase();
        return name.toLowerCase().includes(query) || role.includes(query);
      })
    : base;
  return filtered.sort((a, b) => getCrewSortRank(a) - getCrewSortRank(b) || a[0].localeCompare(b[0]));
}

function renderMapBrief(pinId) {
  const ev = ALL_EVENTS.find((e) => e.id === pinId) || ALL_EVENTS[0];
  const idx = getEventIndexLabel(ev.id);
  const show = ev.type === 'Non-Technical';
  return `<div class="brief-top">
      <span class="brief-badge${show ? ' show' : ''}">Mission ${idx} · ${show ? 'Culture' : 'Tech'}</span>
      <div class="brief-nav" aria-label="Cycle missions">
        <button type="button" data-pin-step="-1" aria-label="Previous mission">${icon('arrowLeft', 15)}</button>
        <button type="button" data-pin-step="1" aria-label="Next mission">${icon('arrowRight', 15)}</button>
      </div>
    </div>
    <h3>${esc(ev.title)}</h3>
    <p>${esc(ev.description)}</p>
    <p class="who"><strong>Coordinators:</strong> ${esc(ev.leads.join(', '))}</p>
    <div class="brief-actions">
      <a class="btn small" href="#event-${esc(ev.id)}">Open briefing ${icon('arrowRight', 15)}</a>
      ${renderPickButton(ev)}
    </div>`;
}

// ---------- Intro ----------
function renderIntro() {
  if (!state.showIntro) return '';
  return `<div class="intro" id="intro-splash" role="dialog" aria-label="Xenzo 2.O intro">
    <div class="intro-inner">
      <p class="intro-tag">${esc(FEST_CONFIG.departmentShort)}</p>
      <p class="intro-wordmark">${formatWordmark()}</p>
      <div class="intro-rule" aria-hidden="true"></div>
    </div>
    <button type="button" class="intro-skip" data-skip-intro>Skip</button>
  </div>`;
}

// ---------- Views ----------
function renderHomeView() {
  const dateLabel = FEST_CONFIG.date || 'TBA';
  const venueLabel = FEST_CONFIG.venue || 'TBA';

  const tickerItems = ALL_EVENTS.map(
    (ev) => `<span class="ticker-item">${esc(ev.title)} <b aria-hidden="true"></b></span>`
  ).join('');

  const stripMarkup = PHOTO_CREW.slice(0, 12)
    .map(
      ([name, file], idx) =>
        `<div class="strip-frame">
          <img src="${thumbUrl(file)}" alt="" title="${esc(name)}" width="400" height="500" loading="lazy">
          <i aria-hidden="true">${String(idx + 1).padStart(2, '0')}</i>
        </div>`
    )
    .join('');

  const pinsMarkup = ALL_EVENTS.map((ev) => {
    const pin = MAP_PINS[ev.id];
    const show = ev.type === 'Non-Technical';
    const active = state.selectedPin === ev.id;
    return `<button type="button" class="pin ${show ? 'show' : 'tech'}" style="left:${pin.x}%;top:${pin.y}%" data-pin="${esc(ev.id)}" aria-label="${esc(ev.title)}" aria-pressed="${active}">
      <i aria-hidden="true">${icon(pin.icon, 17)}</i>
      <span aria-hidden="true">${esc(pin.short)}</span>
    </button>`;
  }).join('');

  return `
    <section class="dive" id="dive-hero" aria-labelledby="poster-title">
      <div class="dive-view">
        <img class="sky" data-src="${artUrl('sunset')}" alt="" width="2601" height="1431" decoding="async" fetchpriority="low">
        <div class="dive-scrim" aria-hidden="true"></div>
        <div class="birds" aria-hidden="true">
          ${pictureMarkup('left', 'bird left')}
          ${pictureMarkup('right', 'bird right')}
        </div>
        ${pictureMarkup('medal', 'medal')}
        ${pictureMarkup('tl', 'corner t l')}
        ${pictureMarkup('tr', 'corner t r')}
        ${pictureMarkup('bl', 'corner b l')}
        ${pictureMarkup('br', 'corner b r')}
        <div class="dive-title">
          <span class="dive-eyebrow">${esc(FEST_CONFIG.departmentShort)}</span>
          <h1 id="poster-title">${formatWordmark()}</h1>
          <p class="tagline">${esc(FEST_CONFIG.tagline)}</p>
          <div class="dive-cta-row">
            <p class="hint">Scroll to enter ${icon('chevronDown', 16)}</p>
            <button type="button" class="skip-dive" data-scroll-city>Jump to map</button>
          </div>
        </div>
        <div class="dive-end">
          <p>Twelve missions. One morning.</p>
          <div class="dive-end-actions">
            <a class="btn" href="#register">Register now ${icon('arrowRight', 16)}</a>
            <a class="btn ghost" href="#events">Browse catalogue</a>
          </div>
        </div>
      </div>
    </section>

    <div class="ticker" aria-hidden="true">
      <div class="ticker-track">${tickerItems}${tickerItems}</div>
    </div>

    <section class="manifesto">
      <div class="manifesto-grid">
        <div class="manifesto-copy">
          <span class="mono-kicker">Edition 2.O · Chennai</span>
          <h2>Five technical battles.<br>Seven <em>stage &amp; table</em> events.</h2>
          <p>Hosted by the ${esc(FEST_CONFIG.department)}. Open across every department for builders, writers, debaters, film buffs, musicians, and strategists.</p>
        </div>
        <dl class="spec-ledger">
          <div class="spec-row"><dt>Date</dt><dd>${esc(dateLabel)}</dd></div>
          <div class="spec-row"><dt>Venue</dt><dd>${esc(venueLabel)}</dd></div>
          <div class="spec-row"><dt>Window</dt><dd>${esc(FEST_CONFIG.timing)}</dd></div>
          <div class="spec-row"><dt>Access</dt><dd>All departments</dd></div>
        </dl>
      </div>
    </section>

    <section class="contact-strip-wrap">
      <div class="contact-strip-head">
        <span>Crew proof sheet · ${EVERYONE_CREW.length} people</span>
        <a class="link" href="#crew">Open full roster →</a>
      </div>
      <a class="strip-wrap" href="#crew" aria-label="Meet the ${EVERYONE_CREW.length}-member fest crew">
        <div class="strip">${stripMarkup}</div>
      </a>
    </section>

    <section class="garage-stage" id="garage-stage" aria-labelledby="garage-title">
      <div class="garage-ghost" aria-hidden="true">2.O</div>
      <div class="garage-top">
        <div>
          <span class="mono-kicker">Show up ready</span>
          <h2 id="garage-title">Pick your lane. <em>Claim your pass.</em></h2>
        </div>
        <a class="btn brass" href="#pass">${icon('ticket', 16)} Build your pass</a>
      </div>
      <div class="garage-car-wrap">
        <img class="garage-car" id="garage-car" src="${assetUrl('art/mustang.png')}" alt="Crimson Mustang showcase" width="980" height="431" loading="lazy" decoding="async">
      </div>
      <div class="garage-specs">
        <div class="garage-spec"><strong>${String(TECHNICAL_EVENTS.length).padStart(2, '0')}</strong><span>Technical battles — Code District</span></div>
        <div class="garage-spec"><strong>${String(NON_TECHNICAL_EVENTS.length).padStart(2, '0')}</strong><span>Stage &amp; table events — Culture Coast</span></div>
        <div class="garage-spec"><strong>09:30–13:30</strong><span>One morning · Open to all departments</span></div>
      </div>
    </section>

    <section class="city" id="mission-map" aria-labelledby="city-title">
      <div class="section-head">
        <div>
          <span class="mono-kicker">12.90°N · 80.22°E</span>
          <h2 id="city-title">Mission map.</h2>
        </div>
        <a class="link" href="#events">Full catalogue →</a>
      </div>
      <div class="city-wrap">
        <div class="map" id="map-canvas">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path class="grid-line" d="M20 0v100M40 0v100M60 0v100M80 0v100M0 20h100M0 40h100M0 60h100M0 80h100"/>
            <path class="sand" d="M82 0C75 18 88 30 80 46S89 70 80 82s2 12-1 18h21V0z"/>
            <path class="sea" d="M86 0C80 18 92 30 84 46S93 70 84 82s2 12-1 18h17V0z"/>
            <path class="wave" d="M90 12c3 4 1 8 4 12M92 38c3 5 0 9 3 14M89 64c3 4 2 9 5 13M91 86c2 4 1 7 3 10"/>
            <path class="park" d="M38 6h9v22h-9zM62 40h9v10h-9zM22 62h8v14h-8z"/>
            <path class="road" d="M0 12L86 8M0 46C24 44 40 60 85 40M0 70L85 66M22 0L26 100M46 0C40 30 70 60 64 100M0 94L60 20L76 0"/>
            <path class="main" d="M83 0C76 18 88 30 80 46S89 70 80 82s2 12-1 18"/>
            <path class="coast-brass" d="M83 0C76 18 88 30 80 46S89 70 80 82s2 12-1 18"/>
          </svg>
          <svg class="compass" viewBox="0 0 60 60" aria-hidden="true">
            <circle cx="30" cy="30" r="24" fill="rgba(241,233,214,0.82)" stroke="#211a12" stroke-width="1.5"/>
            <path d="M30 10L34 30L30 50L26 30Z" fill="#b81d24"/>
            <path d="M10 30L30 26L50 30L30 34Z" fill="#211a12"/>
            <text x="30" y="9" text-anchor="middle" font-size="7" font-family="monospace" fill="#211a12" font-weight="700">N</text>
          </svg>
          <span class="district d-code">Code District</span>
          <span class="district d-show">Culture Coast</span>
          ${pinsMarkup}
        </div>
        <div class="legend">
          <span class="legend-item"><span class="key tech"></span> Technical (${TECHNICAL_EVENTS.length})</span>
          <span class="legend-item"><span class="key show"></span> Culture (${NON_TECHNICAL_EVENTS.length})</span>
          <span class="legend-hint">← / → arrows cycle markers</span>
        </div>
        <div class="brief" id="map-brief" aria-live="polite">
          ${renderMapBrief(state.selectedPin)}
        </div>
      </div>
    </section>

    <section class="armory-band" style="margin-top:88px">
      <img class="armory-bg" src="${assetUrl('art/armory-wall.jpg')}" alt="" width="1400" height="787" loading="lazy" decoding="async">
      <div class="armory-scrim" aria-hidden="true"></div>
      <div class="armory-inner">
        <div class="section-head">
          <div>
            <span class="mono-kicker">Complete loadout</span>
            <h2>The mission index.</h2>
          </div>
          <a class="link" href="#events">Filter &amp; search →</a>
        </div>
        <div class="compact">${renderEventList(ALL_EVENTS)}</div>
      </div>
    </section>

    <section class="block">
      <div class="section-head">
        <div>
          <span class="mono-kicker">Run of show</span>
          <h2>How the day runs.</h2>
        </div>
        <a class="link" href="#schedule">Full schedule →</a>
      </div>
      ${renderTimetable()}
      <p class="soon">Tentative flow. Final timings go out to registered teams.</p>
    </section>

    <section class="shout" style="margin-top:84px">
      <span class="mono-kicker">Open to all departments</span>
      <h2>Bring your squad.</h2>
      ${renderFacts()}
      <div class="shout-actions">
        <a class="btn" href="#register">Registration details ${icon('arrowRight', 16)}</a>
        <a class="btn ghost" href="#pass">${icon('ticket', 16)} My pass</a>
      </div>
    </section>`;
}

function getFilteredEvents() {
  const query = state.eventSearch.trim().toLowerCase();
  return ALL_EVENTS.filter((ev) => {
    const matchType = state.eventFilter === 'All' || ev.type === state.eventFilter;
    const matchQuery =
      !query ||
      `${ev.title} ${ev.description} ${ev.leads.join(' ')}`.toLowerCase().includes(query);
    return matchType && matchQuery;
  });
}

function renderEventsResults() {
  const list = getFilteredEvents();
  if (!list.length) {
    return `<div class="empty-state">
      <p>No mission matches “${esc(state.eventSearch)}”.</p>
      <button type="button" class="btn small brass" data-reset-events>Reset filters</button>
    </div>`;
  }
  return renderEventList(list, { cards: true });
}

function renderEventsView() {
  const counts = {
    All: ALL_EVENTS.length,
    Technical: TECHNICAL_EVENTS.length,
    'Non-Technical': NON_TECHNICAL_EVENTS.length,
  };
  return `
    <div class="page-mast">
      <img src="${assetUrl('art/armory-wall.jpg')}" alt="" width="1400" height="787" decoding="async" fetchpriority="high">
      <div class="page-mast-inner">
        <span class="mono-kicker">Catalogue · ${ALL_EVENTS.length} Events</span>
        <h1>Missions</h1>
        <p>Browse every technical battle and stage event, save favorites to your pass, and head to registration.</p>
      </div>
    </div>
    <section class="block page">
      <div class="toolbar">
        <div class="seg" role="group" aria-label="Event type">
          ${['All', 'Technical', 'Non-Technical']
            .map(
              (type) => `<button type="button" data-event-filter="${type}" aria-pressed="${state.eventFilter === type}">
                ${type === 'Non-Technical' ? 'Culture' : type} <span class="count">${counts[type]}</span>
              </button>`
            )
            .join('')}
        </div>
        <div class="search-box">
          <span class="search-icon">${icon('search', 15)}</span>
          <input id="event-search" type="search" placeholder="Search missions or leads" aria-label="Search missions" value="${esc(state.eventSearch)}">
          <button type="button" class="search-clear" data-clear-event-search aria-label="Clear search" ${state.eventSearch ? '' : 'hidden'}>${icon('x', 15)}</button>
        </div>
      </div>
      <div id="events-results" aria-live="polite">${renderEventsResults()}</div>
    </section>`;
}

function renderEventDetailView(ev) {
  const show = ev.type === 'Non-Technical';
  const idx = ALL_EVENTS.findIndex((e) => e.id === ev.id);
  const prev = ALL_EVENTS[(idx - 1 + ALL_EVENTS.length) % ALL_EVENTS.length];
  const next = ALL_EVENTS[(idx + 1) % ALL_EVENTS.length];
  const related = ALL_EVENTS.filter((e) => e.type === ev.type && e.id !== ev.id);
  const kickerParts = [`Mission ${getEventIndexLabel(ev.id)}`, show ? 'Culture' : 'Technical'];
  if (ev.codename) kickerParts.push(ev.codename);

  const renderCoordCards = (names) =>
    `<div class="people">${names
      .map((name) => renderPersonFigure(name, PHOTO_MAP[cleanName(name)]))
      .join('')}</div>`;

  const leadSection = ev.leadGroups
    ? Object.entries(ev.leadGroups)
        .map(
          ([yearLabel, names]) => `
            <div class="year-group">
              <h3 class="year-label">${esc(yearLabel)} Coordinators</h3>
              ${renderCoordCards(names)}
            </div>`
        )
        .join('')
    : renderCoordCards(ev.leads);

  const highlightsHtml = ev.highlights?.length
    ? `<div class="detail-panel">
        <span class="mono-kicker">${esc(ev.highlightsTitle || 'Highlights')}</span>
        <ul class="bullet-ledger">${ev.highlights.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
      </div>`
    : '';

  const agendaHtml = ev.agenda?.length
    ? `<div class="detail-panel">
        <span class="mono-kicker">Event Agenda</span>
        <ol class="mini-agenda">${ev.agenda
          .map(([t, label]) => `<li><time>${esc(t)}</time><span>${esc(label)}</span></li>`)
          .join('')}</ol>
      </div>`
    : '';

  const criteriaHtml = ev.criteria?.length
    ? `<div class="detail-panel">
        <span class="mono-kicker">Evaluation Criteria</span>
        <dl class="criteria-list">${ev.criteria
          .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`)
          .join('')}</dl>
      </div>`
    : '';

  const rulesHtml = ev.rules?.length
    ? `<div class="detail-panel">
        <span class="mono-kicker">Rules &amp; Guidelines</span>
        <ol class="rules-list">${ev.rules.map((rule) => `<li>${esc(rule)}</li>`).join('')}</ol>
      </div>`
    : '';

  return `
    <section class="brief-hero ${show ? 'show' : 'tech'}">
      <a class="breadcrumb" href="#events">${icon('arrowLeft', 15)} All missions</a>
      <div class="hero-kicker-row">
        <p class="hero-kicker">${esc(kickerParts.join(' · '))}</p>
      </div>
      <h1>${esc(ev.title)}</h1>
      ${ev.subtitle ? `<p class="hero-sub">${esc(ev.subtitle)}</p>` : ''}
      <p class="hero-desc">${esc(ev.description)}</p>
      <div class="hero-actions">
        <a class="btn" href="#register-${esc(ev.id)}">Register for this ${icon('arrowRight', 16)}</a>
        ${renderPickButton(ev)}
      </div>
    </section>

    <section class="block">
      <div class="info-strip">
        <div class="info-cell"><span>Date</span><strong>${esc(ev.date || FEST_CONFIG.date || 'TBA')}</strong></div>
        <div class="info-cell"><span>Timing</span><strong>${esc(ev.time || FEST_CONFIG.timing)}</strong></div>
        <div class="info-cell"><span>Venue</span><strong>${esc(ev.venue || FEST_CONFIG.venue || 'TBA')}</strong></div>
        <div class="info-cell"><span>Team Size</span><strong>${esc(ev.teamSize || 'TBA')}</strong></div>
      </div>

      ${
        highlightsHtml || agendaHtml || criteriaHtml || rulesHtml
          ? `<div class="detail-grid">${highlightsHtml}${criteriaHtml}${agendaHtml}${rulesHtml}</div>`
          : `<p class="soon">Detailed rules, rounds, and venue timings will be announced by the coordinators soon.</p>`
      }

      <div class="section-head" style="margin-top:52px">
        <div>
          <span class="mono-kicker">Event desk</span>
          <h2>Coordinators</h2>
        </div>
      </div>
      ${leadSection}

      <nav class="event-pager" aria-label="Previous and next missions">
        <a href="#event-${esc(prev.id)}">${icon('arrowLeft', 16)} <span>${esc(prev.title)}</span></a>
        <a href="#event-${esc(next.id)}"><span>${esc(next.title)}</span> ${icon('arrowRight', 16)}</a>
      </nav>
    </section>

    <section class="block">
      <div class="section-head">
        <div>
          <span class="mono-kicker">More in this track</span>
          <h2>Also in ${show ? 'culture' : 'technical'}</h2>
        </div>
      </div>
      ${renderEventList(related)}
    </section>`;
}

function renderScheduleView() {
  return `
    <div class="page-mast">
      <img src="${assetUrl('art/workbench.jpg')}" alt="" width="1400" height="814" decoding="async" fetchpriority="high">
      <div class="page-mast-inner">
        <span class="mono-kicker">Run of show · ${esc(FEST_CONFIG.timing)}</span>
        <h1>Schedule</h1>
        <p>Tentative flow for Xenzo 2.O. Final timings go out directly to registered teams.</p>
      </div>
    </div>
    <section class="block page">
      <div class="info-strip">
        <div class="info-cell"><span>Doors Open</span><strong>09:30 AM</strong></div>
        <div class="info-cell"><span>Duration</span><strong>4 Hours</strong></div>
        <div class="info-cell"><span>Missions</span><strong>12 Events</strong></div>
        <div class="info-cell"><span>Close</span><strong>01:30 PM</strong></div>
      </div>
      ${renderTimetable()}
      <div class="shout-actions" style="margin-top:36px">
        <a class="btn" href="#events">Browse missions ${icon('arrowRight', 16)}</a>
        <a class="btn ghost" href="#register">Registration</a>
      </div>
    </section>`;
}

function renderCrewGrid() {
  const members = getFilteredCrew();
  state.activeCrewList = members;
  if (!members.length) {
    return `<div class="empty-state">
      <p>No crew member matches “${esc(state.crewSearch)}”.</p>
      <button type="button" class="btn small brass" data-reset-crew>Show everyone</button>
    </div>`;
  }
  return `<div class="people">${members
    .map(
      ([name, file], idx) => `<button type="button" class="card" data-crew-idx="${idx}" aria-label="Open profile of ${esc(name)}">
        ${renderPersonFigure(name, file)}
      </button>`
    )
    .join('')}</div>`;
}

function renderCrewView() {
  const filters = [
    { name: 'Everyone', count: EVERYONE_CREW.length },
    ...CREW_TEAMS.map((t) => ({ name: t.name, count: t.members.length })),
  ];
  return `
    <div class="page-mast">
      <img src="${assetUrl('art/workbench.jpg')}" alt="" width="1400" height="814" decoding="async" fetchpriority="high">
      <div class="page-mast-inner">
        <span class="mono-kicker">Organising roster · ${EVERYONE_CREW.length} people</span>
        <h1>The Crew</h1>
        <p>Select any portrait to view their dossier and linked events. Use ← / → keys inside the modal to step through.</p>
      </div>
    </div>
    <section class="block page crew-page">
      <div class="toolbar">
        <div class="seg" role="group" aria-label="Choose a crew">
          ${filters
            .map(
              (f) => `<button type="button" data-crew-filter="${esc(f.name)}" aria-pressed="${state.crewFilter === f.name}">
                ${esc(f.name)} <span class="count">${f.count}</span>
              </button>`
            )
            .join('')}
        </div>
        <div class="search-box">
          <span class="search-icon">${icon('search', 15)}</span>
          <input id="crew-search" type="search" placeholder="Search crew or role" aria-label="Search crew" value="${esc(state.crewSearch)}">
          <button type="button" class="search-clear" data-clear-crew-search aria-label="Clear search" ${state.crewSearch ? '' : 'hidden'}>${icon('x', 15)}</button>
        </div>
      </div>
      <div id="crew-results" aria-live="polite">${renderCrewGrid()}</div>
      <dialog class="profile" id="crew-dialog" aria-label="Crew profile">
        <button type="button" class="profile-close" data-close-dialog aria-label="Close profile">${icon('x', 18)}</button>
        <div id="crew-dialog-body"></div>
      </dialog>
    </section>`;
}

function populateCrewDialog(idx) {
  const list = state.activeCrewList;
  if (!list.length) return;
  const wrapped = ((idx % list.length) + list.length) % list.length;
  state.activeCrewIndex = wrapped;
  const [name, file] = list[wrapped];
  const { leads, teams, designTask } = getCrewDetails(name);
  const dialog = document.getElementById('crew-dialog');
  const body = document.getElementById('crew-dialog-body');
  if (!dialog || !body) return;

  dialog.setAttribute('aria-label', name);
  body.innerHTML = `<div class="sheet">
    <div class="profile-media">
      ${
        file
          ? `<img src="${crewUrl(file)}" alt="${esc(name)}">`
          : `<div class="profile-monogram" aria-hidden="true">${esc(name.charAt(0))}<small>Photo soon</small></div>`
      }
    </div>
    <div class="profile-body">
      <h2>${esc(name)}</h2>
      ${
        leads.length
          ? `<h3>Leads</h3><div class="profile-links">${leads
              .map((ev) => `<a href="#event-${esc(ev.id)}" data-close-dialog>${esc(ev.title)}</a>`)
              .join('')}</div>`
          : ''
      }
      ${
        designTask
          ? `<h3>Designing Assignment</h3><p>${esc(designTask)}</p>`
          : ''
      }
      ${
        COORDINATOR_PHONES[cleanName(name)]
          ? `<h3>Contact</h3><p><a class="link" href="tel:${COORDINATOR_PHONES[cleanName(name)].replace(/\s+/g, '')}">${esc(COORDINATOR_PHONES[cleanName(name)])}</a></p>`
          : ''
      }
      ${
        teams.length
          ? `<h3>Team</h3><p>${esc(teams.map((t) => t.name).join(', '))}</p>`
          : !leads.length
            ? '<h3>Team</h3><p>Xenzo 2.O Crew</p>'
            : ''
      }
      <div class="profile-nav">
        <button type="button" class="btn ghost small" data-crew-step="-1" aria-label="Previous character">${icon('arrowLeft', 14)} Prev</button>
        <span style="font:500 0.72rem var(--font-mono);color:var(--ash)">${String(wrapped + 1).padStart(2, '0')} / ${String(list.length).padStart(2, '0')}</span>
        <button type="button" class="btn ghost small" data-crew-step="1" aria-label="Next character">Next ${icon('arrowRight', 14)}</button>
      </div>
    </div>
  </div>`;
}

function renderPassView() {
  const picked = getPicked();
  const holderName = getPassName();
  const passId = getOrCreatePassId();
  const lastDriveUrl = getLastDriveUrl();
  const cloudOn = isFirebaseConfigured() || isDriveConfigured();
  const missions = ALL_EVENTS.filter((ev) => picked.includes(ev.id));

  return `
    <section class="workbench-stage">
      <img class="workbench-bg" src="${assetUrl('art/workbench.jpg')}" alt="" width="1400" height="814" decoding="async" fetchpriority="high">
      <div class="workbench-scrim" aria-hidden="true"></div>
      <div class="workbench-inner">
        <span class="mono-kicker">Fan pass stub · ${esc(passId)}</span>
        <h1 style="margin:10px 0 12px">My Pass</h1>
        <p class="page-lead" style="margin-bottom:28px">Stamp your name, export your 1080×1920 story card PNG${cloudOn ? ' (automatically backed up to Drive &amp; Cloud)' : ''}, and share your loadout.</p>

        <label class="pass-name">
          Issued to
          <input id="pass-name-input" value="${esc(holderName)}" maxLength="28" placeholder="Type your name">
        </label>

        <div class="pass">
          <div class="pass-art">
            <img class="pass-art-car" src="${assetUrl('art/mustang.png')}" alt="" width="980" height="431" decoding="async">
            <div class="pass-art-text">
              <span>${esc(passId)} // FAN PASS</span>
              <p>${formatWordmark()}</p>
            </div>
          </div>
          <div class="pass-body">
            <p class="pass-player" id="pass-player-label">${esc(holderName.trim() || 'Your name')}</p>
            <p class="pass-meta">${esc(FEST_CONFIG.timing)} · ${esc(FEST_CONFIG.department)}</p>
            ${
              missions.length
                ? `<ul>${missions
                    .map(
                      (ev) => `<li>
                        <span>${esc(ev.title)}</span>
                        <span class="pass-type${ev.type === 'Non-Technical' ? ' show' : ''}">${ev.type === 'Non-Technical' ? 'Culture' : 'Tech'}</span>
                        <button type="button" data-pick="${esc(ev.id)}" data-title="${esc(ev.title)}" aria-label="Remove ${esc(ev.title)}">${icon('x', 16)}</button>
                      </li>`
                    )
                    .join('')}</ul>`
                : `<p>No missions saved yet. <a href="#events">Browse the catalogue</a> to load your pass.</p>`
            }
            <p class="pass-note">Fan pass only · Register separately to take part.</p>
          </div>
        </div>

        <div class="pass-actions">
          <button type="button" class="btn brass" id="btn-download-pass">${icon('download', 16)} ${cloudOn ? 'Save & Download PNG' : 'Download Story PNG'}</button>
          <button type="button" class="btn ghost" id="btn-copy-pass">${icon('clipboard', 15)} Copy text</button>
          <a class="btn ghost" href="#register">Go to register ${icon('arrowRight', 15)}</a>
          ${
            missions.length
              ? `<button type="button" class="btn danger" data-clear-pass>${icon('trash', 15)} Clear</button>`
              : ''
          }
        </div>
        <p class="soon" id="pass-status" role="status" aria-live="polite">${
          lastDriveUrl
            ? `Last backup synced to Google Drive (${esc(passId)}).`
            : cloudOn
              ? 'Cloud & Drive backup ready — click Save & Download PNG.'
              : ''
        }</p>
      </div>
    </section>`;
}

function renderRegisterView() {
  const isLive = isFirebaseConfigured() || Boolean(FEST_CONFIG.registrationEndpoint);
  const d = state.draftForm;
  const faqs = getFaqs();
  const passId = getOrCreatePassId();

  const body =
    state.regStatus === 'done'
      ? `<div class="done" role="status">
          <span class="mono-kicker">Confirmed · ${esc(passId)}</span>
          <h2 style="margin-top:10px">You’re on the list.</h2>
          <p class="soon">Your registration${isDriveConfigured() ? ' and pass card' : ''} were saved. Keep your Pass ID: <strong>${esc(passId)}</strong>.</p>
          <div class="shout-actions">
            <a class="btn brass" href="#pass">${icon('ticket', 15)} View my pass</a>
            <a class="btn ghost" href="#schedule">See the schedule</a>
            <button type="button" class="btn ghost" data-reset-reg>Submit another</button>
          </div>
        </div>`
      : `<form class="form" id="register-form">
          <fieldset>
            <legend>Participant Details</legend>
            <label>Full name<input name="name" required maxlength="80" autocomplete="name" value="${esc(d.name)}"></label>
            <label>Email<input name="email" type="email" required maxlength="120" autocomplete="email" value="${esc(d.email)}"></label>
            <label>Mobile number<input name="phone" type="tel" required pattern="[0-9+ ]{10,15}" placeholder="+91 98765 43210" autocomplete="tel" value="${esc(d.phone)}"></label>
            <label>College<input name="college" required maxlength="120" autocomplete="organization" value="${esc(d.college)}"></label>
            <label>Department<input name="department" required maxlength="80" value="${esc(d.department)}"></label>
            <label>Year of study
              <select name="year" required>
                <option value="" ${d.year ? '' : 'selected'} disabled>Choose</option>
                ${['1st', '2nd', '3rd', '4th']
                  .map((yr) => `<option value="${yr}" ${d.year === yr ? 'selected' : ''}>${yr}</option>`)
                  .join('')}
              </select>
            </label>
          </fieldset>

          <fieldset>
            <legend>Events (${state.regEvents.length} selected)</legend>
            <div class="chips">
              ${ALL_EVENTS.map((ev) => {
                const checked = state.regEvents.includes(ev.id);
                const show = ev.type === 'Non-Technical';
                return `<label class="chip${show ? ' show' : ''}">
                  <input type="checkbox" name="events" value="${esc(ev.id)}" ${checked ? 'checked' : ''}>
                  <span>${esc(ev.title)}</span>
                </label>`;
              }).join('')}
            </div>
          </fieldset>

          <fieldset>
            <legend>Team Information</legend>
            <label>Team name (optional)<input name="team" maxlength="60" value="${esc(d.team)}"></label>
            <label>Teammates’ names<input name="teammates" maxlength="300" placeholder="Comma-separated" value="${esc(d.teammates)}"></label>
          </fieldset>

          <p class="consent">Details are used strictly to coordinate Xenzo 2.O.</p>
          ${state.regError ? `<p class="problem" role="alert">${esc(state.regError)}</p>` : ''}
          <div class="form-actions">
            ${
              isLive
                ? `<button class="btn" type="submit" ${state.regStatus === 'submitting' ? 'disabled' : ''}>
                    ${state.regStatus === 'submitting' ? 'Submitting…' : 'Submit registration'}
                  </button>`
                : `<button class="btn" type="submit" disabled>Registration opens soon</button>`
            }
            <button type="button" class="btn ghost" id="btn-copy-summary">${icon('clipboard', 15)} Copy draft summary</button>
          </div>
          <p class="soon" id="reg-copy-status" role="status" aria-live="polite" style="margin:0"></p>
        </form>`;

  return `<section class="block page narrow">
    <span class="mono-kicker">Entry sheet</span>
    <h1>Register</h1>
    ${
      isLive
        ? '<p class="page-lead">Complete the form below to register for Xenzo 2.O.</p>'
        : `<div class="preview-banner">
            Registration has not opened yet. Missions saved on your pass stay synced here — copy your draft summary anytime so you’re ready when entries go live.
          </div>`
    }
    ${renderFacts()}
    ${body}
    <p class="soon" style="margin-top:26px">
      Announcements on <a class="link" href="${esc(FEST_CONFIG.instagramUrl)}" target="_blank" rel="noreferrer">${esc(FEST_CONFIG.instagramHandle)}</a>.
    </p>
    <div style="margin-top:56px">
      <span class="mono-kicker">FAQ</span>
      <h2 style="margin-top:8px">Common questions</h2>
    </div>
    <div class="faq">
      ${faqs
        .map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`)
        .join('')}
    </div>
  </section>`;
}

function renderNotFoundView() {
  return `<section class="block page narrow not-found">
    <span class="mono-kicker">Error 404</span>
    <h1 style="margin-top:12px">Route not found</h1>
    <p class="soon" style="margin:14px auto 28px">That page isn’t on the map.</p>
    <div class="dive-end-actions">
      <a class="btn" href="#home">Back to home</a>
      <a class="btn ghost" href="#events">Browse missions</a>
    </div>
  </section>`;
}

// ---------- Shell ----------
function renderShell() {
  const { raw, section, event } = parseRoute();
  state.route = raw;
  const activeNav = section === 'event' ? 'events' : section;
  const pickedCount = getPicked().length;
  const muted = isMuted();

  let mainHtml = '';
  let pageTitle = '';

  if (section === 'home') {
    mainHtml = renderHomeView();
  } else if (section === 'events') {
    mainHtml = renderEventsView();
    pageTitle = 'Missions';
  } else if (section === 'event' && event) {
    mainHtml = renderEventDetailView(event);
    pageTitle = event.title;
  } else if (section === 'schedule') {
    mainHtml = renderScheduleView();
    pageTitle = 'Schedule';
  } else if (section === 'crew') {
    mainHtml = renderCrewView();
    pageTitle = 'Crew';
  } else if (section === 'pass') {
    mainHtml = renderPassView();
    pageTitle = 'My pass';
  } else if (section === 'register') {
    const pre = event ? [event.id] : [];
    state.regEvents = [...new Set([...state.regEvents, ...getPicked(), ...pre])];
    mainHtml = renderRegisterView();
    pageTitle = 'Register';
  } else {
    mainHtml = renderNotFoundView();
    pageTitle = 'Not found';
  }

  document.title = pageTitle ? `${pageTitle} · Xenzo 2.O` : 'Xenzo 2.O — Technical & Cultural Fest';

  const showHud = pickedCount > 0 && section !== 'pass' && section !== 'register';

  root.innerHTML = `<div class="xx">
    ${renderIntro()}
    <button type="button" class="skip" data-skip-content>Skip to content</button>

    <header class="nav${state.menuOpen ? ' open' : ''}" id="site-header">
      <div class="nav-in">
        <a class="mark" href="#home">${formatWordmark()}</a>
        <nav id="menu" aria-label="Main">
          ${NAV_LINKS.map(
            (link) =>
              `<a href="#${link.id}" ${activeNav === link.id ? 'aria-current="page"' : ''}>${esc(link.label)}</a>`
          ).join('')}
          <a href="#pass" ${activeNav === 'pass' ? 'aria-current="page"' : ''}>Pass</a>
          <a class="nav-drawer-reg" href="#register">Register</a>
        </nav>
        <div class="nav-tools">
          ${
            pickedCount
              ? `<a class="pass-pill" href="#pass" aria-label="My pass with ${pickedCount} saved missions">${icon('ticket', 14)}<span>Saved</span><b>${pickedCount}</b></a>`
              : ''
          }
          <button type="button" class="icon-btn" data-toggle-mute aria-pressed="${muted}" aria-label="${muted ? 'Unmute sounds' : 'Mute sounds'}" title="${muted ? 'Sound off' : 'Sound on'}">
            ${icon(muted ? 'volumeX' : 'volume2', 15)}
          </button>
          <a class="btn small nav-register" href="#register">Register</a>
          <button type="button" class="burger" data-toggle-menu aria-controls="menu" aria-expanded="${state.menuOpen}" aria-label="${state.menuOpen ? 'Close menu' : 'Open menu'}">
            ${icon(state.menuOpen ? 'x' : 'menu', 20)}
          </button>
        </div>
      </div>
      <div class="scroll-rail" aria-hidden="true"><div class="scroll-rail-fill" id="scroll-rail-fill"></div></div>
    </header>

    <main id="content" tabindex="-1" class="view">
      ${mainHtml}
    </main>

    ${
      showHud
        ? `<aside class="hud" aria-label="Saved missions">
            <p aria-live="polite"><b>${String(pickedCount).padStart(2, '0')}</b> ${pickedCount === 1 ? 'mission' : 'missions'} saved</p>
            <a class="btn brass small" href="#pass">${icon('ticket', 14)} Open pass</a>
          </aside>`
        : ''
    }

    <div id="toast-root" role="status" aria-live="polite"></div>

    <footer>
      <div class="foot">
        <div>
          <a class="mark" href="#home">${formatWordmark()}</a>
          <p style="margin:0 0 8px;color:var(--brass);font:900 italic 1.28rem/1 var(--font-cond);letter-spacing:0.06em;text-transform:uppercase">${esc(FEST_CONFIG.tagline)}</p>
          <a class="foot-ig" href="${esc(FEST_CONFIG.instagramUrl)}" target="_blank" rel="noreferrer">
            ${icon('instagram', 15)} ${esc(FEST_CONFIG.instagramHandle)}
          </a>
        </div>
        <nav aria-label="Pages">
          <h2>Explore</h2>
          ${NAV_LINKS.map((l) => `<a href="#${l.id}">${esc(l.label)}</a>`).join('')}
          <a href="#pass">My pass</a>
          <a href="#register">Register</a>
        </nav>
        ${['Technical', 'Non-Technical']
          .map(
            (type) => `<nav aria-label="${type} events">
              <h2>${type === 'Non-Technical' ? 'Culture' : type}</h2>
              ${ALL_EVENTS.filter((e) => e.type === type)
                .map((e) => `<a href="#event-${esc(e.id)}">${esc(e.title)}</a>`)
                .join('')}
            </nav>`
          )
          .join('')}
      </div>
      <div class="legal">
        <button type="button" class="top-btn" data-back-top>${icon('arrowUp', 13)} Top</button>
      </div>
    </footer>
  </div>`;

  setupViewEffects();
}

// ---------- Scroll Motion & Effects ----------
function setupScrollRail() {
  const fill = document.getElementById('scroll-rail-fill');
  if (!fill) return;
  let raf = 0;
  const update = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    fill.style.transform = `scaleX(${max > 0 ? clamp01(window.scrollY / max) : 0})`;
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  addCleanup(() => {
    cancelAnimationFrame(raf);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  });
}

function setupDiveParallax() {
  const dive = document.getElementById('dive-hero');
  if (!dive) return;

  const sky = dive.querySelector('.sky');
  const loadSky = () => {
    if (sky && !sky.getAttribute('src') && sky.dataset.src) {
      sky.src = sky.dataset.src;
      sky.removeAttribute('data-src');
    }
  };
  if (prefersReducedMotion()) {
    loadSky();
    if (sky) sky.style.opacity = '1';
    return;
  }
  const title = dive.querySelector('.dive-title');
  const birds = dive.querySelector('.birds');
  const birdL = dive.querySelector('.bird.left');
  const birdR = dive.querySelector('.bird.right');
  const medal = dive.querySelector('.medal');
  const end = dive.querySelector('.dive-end');
  // Decode corner frames gently after first paint without blocking mount
  const corners = [...dive.querySelectorAll('.corner')];

  const applyLayer = (el, opacity, transform) => {
    if (!el) return;
    el.style.opacity = String(opacity);
    el.style.transform = transform;
    el.style.visibility = opacity < 0.01 ? 'hidden' : 'visible';
  };

  const getTarget = () => {
    const rect = dive.getBoundingClientRect();
    return clamp01((64 - rect.top) / (rect.height - window.innerHeight + 64));
  };

  const paint = (p) => {
    const t = smoothstep(p, 0.02, 0.42);
    for (const c of corners) {
      const dx = c.classList.contains('l') ? -1 : 1;
      const dy = c.classList.contains('t') ? -1 : 1;
      applyLayer(c, 1 - smoothstep(p, 0.28, 0.42), `translate(${dx * t * 60}%, ${dy * t * 60}%) scale(${1 + t * 1.5})`);
    }
    applyLayer(title, 1 - smoothstep(p, 0.12, 0.24), `scale(${1 + smoothstep(p, 0, 0.24) * 0.78})`);
    const m = smoothstep(p, 0.14, 0.42);
    const out = smoothstep(p, 0.5, 0.8);
    applyLayer(birds, smoothstep(p, 0.14, 0.3) * (1 - smoothstep(p, 0.68, 0.8)), `scale(${0.55 + m * 0.45})`);
    applyLayer(birdL, 1, `translateX(${-out * 110}%) scale(${1 + out * 1.05})`);
    applyLayer(birdR, 1, `translateX(${out * 110}%) scale(${1 + out * 1.05})`);
    applyLayer(
      medal,
      smoothstep(p, 0.14, 0.3) * (1 - smoothstep(p, 0.6, 0.76)),
      `translate(-50%, -50%) rotate(${p * 110}deg) scale(${0.55 + m * 0.45 + out ** 2 * 4.5})`
    );
    if (p >= 0.24) loadSky();
    applyLayer(sky, smoothstep(p, 0.46, 0.66), `scale(${1.35 - smoothstep(p, 0.46, 0.95) * 0.35})`);
    const e = smoothstep(p, 0.74, 0.9);
    applyLayer(end, e, `translateY(${(1 - e) * 48}px)`);
  };

  let current = getTarget();
  let raf = 0;
  let lastTime = 0;

  const tick = (now) => {
    const target = getTarget();
    const dt = lastTime ? Math.min(now - lastTime, 64) : 16;
    lastTime = now;
    current += (target - current) * (1 - Math.exp(-dt / 120));
    if (Math.abs(target - current) < 0.0004) current = target;
    paint(current);
    raf = current === target ? 0 : requestAnimationFrame(tick);
  };

  const kick = () => {
    if (!raf) {
      lastTime = 0;
      raf = requestAnimationFrame(tick);
    }
  };

  paint(current);
  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick, { passive: true });
  addCleanup(() => {
    cancelAnimationFrame(raf);
    window.removeEventListener('scroll', kick);
    window.removeEventListener('resize', kick);
  });
}

function setupMustangDrift() {
  const stage = document.getElementById('garage-stage');
  const car = document.getElementById('garage-car');
  if (!stage || !car || prefersReducedMotion()) return;
  let raf = 0;
  const update = () => {
    raf = 0;
    const rect = stage.getBoundingClientRect();
    const progress = clamp01((window.innerHeight - rect.top) / (window.innerHeight + rect.height));
    const tx = (0.5 - progress) * 56;
    const sc = 0.96 + Math.sin(progress * Math.PI) * 0.05;
    car.style.transform = `translateX(${tx.toFixed(1)}px) scale(${sc.toFixed(3)})`;
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  addCleanup(() => {
    cancelAnimationFrame(raf);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  });
}

function setupViewEffects() {
  runCleanups();
  setupScrollRail();
  setupDiveParallax();
  setupMustangDrift();

  const intro = document.getElementById('intro-splash');
  if (intro) {
    intro.addEventListener('animationend', (e) => {
      if (e.animationName === 'intro-lift') {
        state.showIntro = false;
        intro.remove();
      }
    });
  }

  const dialog = document.getElementById('crew-dialog');
  if (dialog) {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  }
}

// ---------- Film-Stamp Toast ----------
function showToast(detail) {
  const container = document.getElementById('toast-root');
  if (!container) return;
  window.clearTimeout(state.toastTimer);
  container.innerHTML = `<div class="passed" data-toast-id="${detail.id}">
    <div class="passed-band">
      <p class="passed-title">${esc(detail.title || 'Saved to pass')}</p>
      <p>${esc(detail.note)}</p>
    </div>
  </div>`;
  state.toastTimer = window.setTimeout(() => {
    if (container) container.innerHTML = '';
  }, 2650);
}

// ---------- Partial Updates ----------
function updatePickButtons() {
  const picked = getPicked();
  document.querySelectorAll('[data-pick]').forEach((btn) => {
    if (btn.closest('.pass')) return;
    const id = btn.dataset.pick;
    const title = btn.dataset.title || '';
    const active = picked.includes(id);
    btn.setAttribute('aria-pressed', String(active));
    btn.setAttribute('aria-label', `${active ? 'Saved' : 'Save'} ${title}`);
    btn.innerHTML = `${icon(active ? 'check' : 'star', 13)} <span>${active ? 'Saved' : 'Save'}</span>`;
  });

  const count = picked.length;
  const headerPill = document.querySelector('.pass-pill');
  const navTools = document.querySelector('.nav-tools');
  if (count > 0) {
    if (headerPill) {
      const b = headerPill.querySelector('b');
      if (b) b.textContent = String(count);
    } else if (navTools) {
      navTools.insertAdjacentHTML(
        'afterbegin',
        `<a class="pass-pill" href="#pass" aria-label="My pass with ${count} saved missions">${icon('ticket', 14)}<span>Saved</span><b>${count}</b></a>`
      );
    }
  } else if (headerPill) {
    headerPill.remove();
  }

  const { section } = parseRoute();
  const hud = document.querySelector('.hud');
  if (count > 0 && section !== 'pass' && section !== 'register') {
    const text = `<b>${String(count).padStart(2, '0')}</b> ${count === 1 ? 'mission' : 'missions'} saved`;
    if (hud) {
      const p = hud.querySelector('p');
      if (p) p.innerHTML = text;
    } else {
      const toastRoot = document.getElementById('toast-root');
      if (toastRoot) {
        toastRoot.insertAdjacentHTML(
          'beforebegin',
          `<aside class="hud" aria-label="Saved missions"><p aria-live="polite">${text}</p><a class="btn brass small" href="#pass">${icon('ticket', 14)} Open pass</a></aside>`
        );
      }
    }
  } else if (hud) {
    hud.remove();
  }
}

function selectMapPin(pinId) {
  state.selectedPin = pinId;
  document.querySelectorAll('.pin[data-pin]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.pin === pinId));
  });
  const brief = document.getElementById('map-brief');
  if (brief) brief.innerHTML = renderMapBrief(pinId);
}

function stepMapPin(delta) {
  const idx = ALL_EVENTS.findIndex((e) => e.id === state.selectedPin);
  const next = ALL_EVENTS[(idx + delta + ALL_EVENTS.length) % ALL_EVENTS.length];
  selectMapPin(next.id);
}

async function copyText(text, statusEl, successMsg) {
  try {
    await navigator.clipboard.writeText(text);
    if (statusEl) statusEl.textContent = successMsg;
  } catch {
    if (statusEl) statusEl.textContent = 'Copy blocked by browser — select and copy manually.';
  }
}

// ---------- Events ----------
document.addEventListener('click', async (e) => {
  const target = e.target;

  if (state.menuOpen && !target.closest('#site-header')) {
    state.menuOpen = false;
    document.getElementById('site-header')?.classList.remove('open');
    document.querySelector('[data-toggle-menu]')?.setAttribute('aria-expanded', 'false');
  }

  if (target.closest('[data-skip-intro]') || target.closest('#intro-splash')) {
    state.showIntro = false;
    document.getElementById('intro-splash')?.remove();
    return;
  }

  if (target.closest('[data-skip-content]')) {
    document.getElementById('content')?.focus();
    return;
  }

  if (target.closest('[data-back-top]')) {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
    return;
  }

  if (target.closest('[data-scroll-city]')) {
    document.getElementById('mission-map')?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'instant' : 'smooth',
    });
    return;
  }

  const burger = target.closest('[data-toggle-menu]');
  if (burger) {
    state.menuOpen = !state.menuOpen;
    const header = document.getElementById('site-header');
    header?.classList.toggle('open', state.menuOpen);
    burger.setAttribute('aria-expanded', String(state.menuOpen));
    burger.setAttribute('aria-label', state.menuOpen ? 'Close menu' : 'Open menu');
    burger.innerHTML = icon(state.menuOpen ? 'x' : 'menu', 20);
    return;
  }

  if (target.closest('#menu a')) {
    state.menuOpen = false;
    document.getElementById('site-header')?.classList.remove('open');
    return;
  }

  const muteBtn = target.closest('[data-toggle-mute]');
  if (muteBtn) {
    const nextMuted = toggleMuted();
    muteBtn.setAttribute('aria-pressed', String(nextMuted));
    muteBtn.setAttribute('aria-label', nextMuted ? 'Unmute sounds' : 'Mute sounds');
    muteBtn.setAttribute('title', nextMuted ? 'Sound off' : 'Sound on');
    muteBtn.innerHTML = icon(nextMuted ? 'volumeX' : 'volume2', 15);
    return;
  }

  const pickBtn = target.closest('[data-pick]');
  if (pickBtn) {
    const id = pickBtn.dataset.pick;
    const title = pickBtn.dataset.title || 'Mission';
    const { adding } = togglePicked(id);
    if (adding) {
      announceMissionPassed(`${title} added to your pass.`, { title: 'Saved to pass' });
    }
    if (parseRoute().section === 'pass') {
      renderShell();
    } else {
      updatePickButtons();
    }
    return;
  }

  if (target.closest('[data-clear-pass]')) {
    clearPicked();
    renderShell();
    return;
  }

  const dlBtn = target.closest('#btn-download-pass');
  if (dlBtn) {
    const statusEl = document.getElementById('pass-status');
    const inputEl = document.getElementById('pass-name-input');
    const rawName = (inputEl ? inputEl.value : getPassName()).trim();
    if (rawName) setPassName(rawName);
    const holderName = rawName || 'Guest';
    const picked = getPicked();
    const passId = getOrCreatePassId();
    const eventTitles = ALL_EVENTS.filter((ev) => picked.includes(ev.id)).map((ev) => ev.title);

    dlBtn.disabled = true;
    if (statusEl) statusEl.textContent = 'Rendering 1080×1920 PNG…';
    try {
      const pngBlob = await downloadPassPng(holderName, picked, passId);
      const savedTo = ['device'];
      let driveUrl = '';
      let driveFileId = '';

      if (isDriveConfigured()) {
        if (statusEl) statusEl.textContent = 'Saving pass & text record to Google Drive…';
        try {
          const driveRes = await savePassToDrive({
            type: 'pass',
            passId,
            holderName,
            events: picked,
            eventTitles,
            pngBlob,
          });
          driveUrl = driveRes.driveUrl || '';
          driveFileId = driveRes.fileId || '';
          if (driveUrl) setLastDriveUrl(driveUrl);
          removeDriveQueueItem(passId);
          savedTo.push('Google Drive');
        } catch {
          // Queue locally so the pass record auto-uploads when connection returns
          enqueueDriveItem({ type: 'pass', passId, holderName, events: picked, eventTitles });
        }
      } else {
        // Keep a local record queued for Drive once CLOUD_CONFIG.driveEndpoint is activated
        enqueueDriveItem({ type: 'pass', passId, holderName, events: picked, eventTitles });
      }

      if (isFirebaseConfigured()) {
        try {
          await savePassToFirestore({
            passId,
            holderName,
            events: picked,
            eventTitles,
            driveUrl,
            driveFileId,
          });
          savedTo.push('Firebase');
        } catch (fbErr) {
          // If this passId was already saved earlier (immutable create-only rule), rotate once
          if (fbErr?.code === 'permission-denied') {
            try {
              const freshId = rotatePassId();
              await savePassToFirestore({
                passId: freshId,
                holderName,
                events: picked,
                eventTitles,
                driveUrl,
                driveFileId,
              });
              savedTo.push('Firebase');
            } catch {
              // Non-fatal: keep local download intact
            }
          }
        }
      }

      if (statusEl) {
        statusEl.textContent =
          savedTo.length > 1
            ? `Pass ${passId} saved to ${listFormat(savedTo)}.`
            : `Story card PNG saved (${passId}).`;
      }
      announceMissionPassed(
        savedTo.length > 1 ? `Backed up to ${listFormat(savedTo)}.` : 'Your Xenzo 2.O pass card is downloaded.',
        { title: 'Pass saved' }
      );
    } catch {
      if (statusEl) statusEl.textContent = 'Export unavailable in this browser mode.';
    } finally {
      dlBtn.disabled = false;
    }
    return;
  }

  if (target.closest('#btn-copy-pass')) {
    const statusEl = document.getElementById('pass-status');
    await copyText(buildPassShareText(getPassName(), getPicked(), getOrCreatePassId()), statusEl, 'Copied to clipboard.');
    return;
  }

  if (target.closest('#btn-copy-summary')) {
    const statusEl = document.getElementById('reg-copy-status');
    const d = state.draftForm;
    const events = ALL_EVENTS.filter((ev) => state.regEvents.includes(ev.id)).map((ev) => `• ${ev.title}`);
    const summary = [
      'Xenzo 2.O — Draft Registration',
      `Name: ${d.name || '—'}`,
      `Email: ${d.email || '—'}`,
      `Phone: ${d.phone || '—'}`,
      `College: ${d.college || '—'}`,
      `Department: ${d.department || '—'}`,
      `Year: ${d.year || '—'}`,
      `Events (${events.length}):\n${events.length ? events.join('\n') : 'None selected'}`,
      `Team: ${d.team || '—'}`,
      `Teammates: ${d.teammates || '—'}`,
    ].join('\n');
    await copyText(summary, statusEl, 'Draft summary copied.');
    return;
  }

  if (target.closest('[data-reset-reg]')) {
    state.regStatus = 'idle';
    state.regError = '';
    renderShell();
    return;
  }

  const pinBtn = target.closest('.pin[data-pin]');
  if (pinBtn) {
    selectMapPin(pinBtn.dataset.pin);
    return;
  }
  const pinStep = target.closest('[data-pin-step]');
  if (pinStep) {
    stepMapPin(Number(pinStep.dataset.pinStep));
    return;
  }

  const evFilter = target.closest('[data-event-filter]');
  if (evFilter) {
    state.eventFilter = evFilter.dataset.eventFilter;
    document.querySelectorAll('[data-event-filter]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.eventFilter === state.eventFilter));
    });
    const res = document.getElementById('events-results');
    if (res) res.innerHTML = renderEventsResults();
    return;
  }
  if (target.closest('[data-clear-event-search]') || target.closest('[data-reset-events]')) {
    state.eventSearch = '';
    if (target.closest('[data-reset-events]')) state.eventFilter = 'All';
    renderShell();
    return;
  }

  const crewFilter = target.closest('[data-crew-filter]');
  if (crewFilter) {
    state.crewFilter = crewFilter.dataset.crewFilter;
    document.querySelectorAll('[data-crew-filter]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.crewFilter === state.crewFilter));
    });
    const res = document.getElementById('crew-results');
    if (res) res.innerHTML = renderCrewGrid();
    return;
  }
  if (target.closest('[data-clear-crew-search]') || target.closest('[data-reset-crew]')) {
    state.crewSearch = '';
    if (target.closest('[data-reset-crew]')) state.crewFilter = 'Everyone';
    renderShell();
    return;
  }

  const crewCard = target.closest('[data-crew-idx]');
  if (crewCard) {
    populateCrewDialog(Number(crewCard.dataset.crewIdx));
    document.getElementById('crew-dialog')?.showModal();
    return;
  }
  const crewStep = target.closest('[data-crew-step]');
  if (crewStep) {
    populateCrewDialog(state.activeCrewIndex + Number(crewStep.dataset.crewStep));
    return;
  }
  if (target.closest('[data-close-dialog]')) {
    document.getElementById('crew-dialog')?.close();
    return;
  }
});

document.addEventListener('input', (e) => {
  const target = e.target;

  if (target.id === 'event-search') {
    state.eventSearch = target.value;
    const clearBtn = document.querySelector('[data-clear-event-search]');
    if (clearBtn) clearBtn.hidden = !state.eventSearch;
    const res = document.getElementById('events-results');
    if (res) res.innerHTML = renderEventsResults();
    return;
  }

  if (target.id === 'crew-search') {
    state.crewSearch = target.value;
    const clearBtn = document.querySelector('[data-clear-crew-search]');
    if (clearBtn) clearBtn.hidden = !state.crewSearch;
    const res = document.getElementById('crew-results');
    if (res) res.innerHTML = renderCrewGrid();
    return;
  }

  if (target.id === 'pass-name-input') {
    setPassName(target.value);
    const label = document.getElementById('pass-player-label');
    if (label) label.textContent = target.value.trim() || 'Your name';
    return;
  }

  if (target.closest('#register-form') && target.name && target.name !== 'events') {
    state.draftForm[target.name] = target.value;
  }
});

document.addEventListener('change', (e) => {
  const target = e.target;
  if (target.closest('#register-form') && target.name === 'events') {
    const id = target.value;
    if (target.checked) {
      state.regEvents = [...new Set([...state.regEvents, id])];
    } else {
      state.regEvents = state.regEvents.filter((x) => x !== id);
    }
    const legend = target.closest('fieldset')?.querySelector('legend');
    if (legend) legend.textContent = `Events (${state.regEvents.length} selected)`;
    setPicked(state.regEvents);
    updatePickButtons();
  }
});

document.addEventListener('submit', async (e) => {
  if (e.target.id !== 'register-form') return;
  e.preventDefault();
  const useFirebase = isFirebaseConfigured();
  const useEndpoint = Boolean(FEST_CONFIG.registrationEndpoint);
  if (!useFirebase && !useEndpoint) return;

  if (!state.regEvents.length) {
    state.regError = 'Please select at least one event.';
    renderShell();
    return;
  }

  state.regStatus = 'submitting';
  state.regError = '';
  renderShell();

  const passId = getOrCreatePassId();
  const eventTitles = ALL_EVENTS.filter((ev) => state.regEvents.includes(ev.id)).map((ev) => ev.title);
  if (state.draftForm.name) setPassName(state.draftForm.name);

  try {
    let driveUrl = '';
    if (isDriveConfigured()) {
      try {
        const pngBlob = await generatePassBlob(state.draftForm.name, state.regEvents, passId);
        const driveRes = await savePassToDrive({
          type: 'registration',
          passId,
          holderName: state.draftForm.name,
          events: state.regEvents,
          eventTitles,
          pngBlob,
          ...state.draftForm,
        });
        driveUrl = driveRes.driveUrl || '';
        if (driveUrl) setLastDriveUrl(driveUrl);
      } catch {
        // Proceed with registration even if Drive upload fails
      }
    }

    if (useFirebase) {
      await saveRegistrationToFirestore({
        passId,
        ...state.draftForm,
        events: state.regEvents,
        eventTitles,
        driveUrl,
      });
    } else if (useEndpoint) {
      const res = await fetch(FEST_CONFIG.registrationEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          passId,
          ...state.draftForm,
          events: eventTitles,
          driveUrl,
        }),
      });
      if (!res.ok) throw new Error('Request failed');
    }

    state.regStatus = 'done';
    renderShell();
    announceMissionPassed(`Pass ${passId} confirmed. See you at the fest.`, { title: 'Registered' });
  } catch {
    state.regStatus = 'error';
    state.regError = 'Registration did not go through. Check your connection and try again.';
    renderShell();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (state.showIntro) {
      state.showIntro = false;
      document.getElementById('intro-splash')?.remove();
    }
    if (state.menuOpen) {
      state.menuOpen = false;
      document.getElementById('site-header')?.classList.remove('open');
      document.querySelector('[data-toggle-menu]')?.setAttribute('aria-expanded', 'false');
    }
  }

  const dialog = document.getElementById('crew-dialog');
  if (dialog?.open) {
    if (e.key === 'ArrowRight') populateCrewDialog(state.activeCrewIndex + 1);
    if (e.key === 'ArrowLeft') populateCrewDialog(state.activeCrewIndex - 1);
    return;
  }

  if (e.target.closest?.('#mission-map')) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      stepMapPin(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      stepMapPin(-1);
    }
  }
});

window.addEventListener('xenzo:toast', (e) => showToast(e.detail));

window.addEventListener('hashchange', () => {
  state.menuOpen = false;
  renderShell();
  window.scrollTo({ top: 0, behavior: 'instant' });
});

// ---------- Idle Prefetch for 0ms Route Transitions ----------
function warmAssetsOnIdle() {
  // Keep the first navigation free of large artwork downloads.
  // Decorative frame assets begin loading only after the page's load event.
  const loadHeroLayers = () => {
    document.querySelectorAll('picture img[data-src]').forEach((img) => {
      const source = img.parentElement?.querySelector('source[data-srcset]');
      if (source) {
        source.srcset = source.dataset.srcset;
        source.removeAttribute('data-srcset');
      }
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  };

  const schedule = () => {
    const run = () => loadHeroLayers();
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(run, { timeout: 1800 });
    } else {
      window.setTimeout(run, 900);
    }
  };

  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, { once: true });
}

// ---------- Auto-flush queued Drive pass records once online & configured ----------
async function flushDriveQueue() {
  if (!isDriveConfigured() || !navigator.onLine) return;
  const queue = getDriveQueue();
  for (const item of queue) {
    try {
      const pngBlob = await generatePassBlob(item.holderName, item.events || [], item.passId);
      await savePassToDrive({ ...item, pngBlob });
      removeDriveQueueItem(item.passId);
    } catch {
      break; // stop on network error, retry next load/online event
    }
  }
}

window.addEventListener('online', () => { flushDriveQueue(); });

// ---------- Boot (Instant 0ms First Paint — no blocking splash!) ----------
markIntroSeen();
renderShell();
warmAssetsOnIdle();
flushDriveQueue();
