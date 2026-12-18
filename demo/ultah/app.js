import { sfx } from '../../js/sfx.js';
import { ICONS } from '../../js/art.js';

const storyShell = document.getElementById('storyShell');
const stepDotsContainer = document.getElementById('stepDots');
const prevPageBtn = document.getElementById('prevPageBtn');
const backToStudio = document.getElementById('backToStudio');
const soundToggle = document.getElementById('soundToggle');
const soundToggleIcon = document.getElementById('soundToggleIcon');
const soundToggleLabel = document.getElementById('soundToggleLabel');

// Page sections mapped by ID
const pageEls = {
  envelope: document.getElementById('pageEnvelope'),
  cake: document.getElementById('pageCake'),
  polaroids: document.getElementById('pagePolaroids'),
  voicenote: document.getElementById('pageVoiceNote'),
  letter: document.getElementById('pageLetter'),
  finale: document.getElementById('pageFinale'),
};

// Page 1: Envelope
const envelopeCard = document.getElementById('envelopeCard');
const waxSealBtn = document.getElementById('waxSealBtn');
const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');

// Page 2: Watercolor Cake + Mic Blow
const candlesRow = document.getElementById('candlesRow');
const candleBtns = Array.from(candlesRow.querySelectorAll('.candle-btn'));
const blowControls = document.getElementById('blowControls');
const micMeter = document.getElementById('micMeter');
const micStatusLabel = document.getElementById('micStatusLabel');
const candleCounterMic = document.getElementById('candleCounterMic');
const micMeterFill = document.getElementById('micMeterFill');
const micBlowBtn = document.getElementById('micBlowBtn');
const micBlowLabel = document.getElementById('micBlowLabel');
const holdBlowBtn = document.getElementById('holdBlowBtn');
const blowHint = document.getElementById('blowHint');
const wishBanner = document.getElementById('wishBanner');
const wishUnlockedText = document.getElementById('wishUnlockedText');
const toPolaroidBtn = document.getElementById('toPolaroidBtn');

// Page 3: Polaroids
const polaroidDeck = document.getElementById('polaroidDeck');
const deckCounter = document.getElementById('deckCounter');
const nextPolaroidBtn = document.getElementById('nextPolaroidBtn');
const afterPolaroidBtn = document.getElementById('afterPolaroidBtn');
const afterPolaroidLabel = document.getElementById('afterPolaroidLabel');

// Page 4 (Add-on): Voice Note Cassette Player
const cassetteShell = document.getElementById('cassetteShell');
const vnPlayBtn = document.getElementById('vnPlayBtn');
const vnPlayIcon = document.getElementById('vnPlayIcon');
const vnWaveform = document.getElementById('vnWaveform');
const vnCurrentTime = document.getElementById('vnCurrentTime');
const vnDurationTime = document.getElementById('vnDurationTime');
const vnDemoCaption = document.getElementById('vnDemoCaption');
const vnAudioEl = document.getElementById('vnAudioEl');
const toLetterFromVnBtn = document.getElementById('toLetterFromVnBtn');

// Page 5: Letter
const toFinaleBtn = document.getElementById('toFinaleBtn');

// Page 6: Full-Card Drawable Scrapbook Finale
const scrapbookStage = document.getElementById('scrapbookStage');
const drawModeToggle = document.getElementById('drawModeToggle');
const drawModeLabel = document.getElementById('drawModeLabel');
const finaleCollage = document.getElementById('finaleCollage');
const finaleVnBadge = document.getElementById('finaleVnBadge');
const scrapbookReplyLabel = document.getElementById('scrapbookReplyLabel');
const scrapbookReplyLive = document.getElementById('scrapbookReplyLive');
const replyNoteInput = document.getElementById('replyNoteInput');
const doodleCanvas = document.getElementById('doodleCanvas');
const doodlePlaceholder = document.getElementById('doodlePlaceholder');
const swatchBtns = Array.from(document.querySelectorAll('.swatch'));
const undoDoodleBtn = document.getElementById('undoDoodleBtn');
const clearDoodleBtn = document.getElementById('clearDoodleBtn');
const shareScrapbookWaBtn = document.getElementById('shareScrapbookWaBtn');
const downloadScrapbookBtn = document.getElementById('downloadScrapbookBtn');
const replayStoryBtn = document.getElementById('replayStoryBtn');
const exportResult = document.getElementById('exportResult');
const exportStatus = document.getElementById('exportStatus');
const exportPreviewImg = document.getElementById('exportPreviewImg');
const directWaOpenLink = document.getElementById('directWaOpenLink');

// Demo bar
const demoStudioBar = document.getElementById('demoStudioBar');
const demoNameForm = document.getElementById('demoNameForm');
const demoNameInput = document.getElementById('demoNameInput');
const studioOrderBtn = document.getElementById('studioOrderBtn');
const confettiCanvas = document.getElementById('confettiCanvas');

const PLAY_SVG = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>`;
const PAUSE_SVG = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>`;

soundToggleIcon.innerHTML = ICONS.soundOn;
vnPlayIcon.innerHTML = PLAY_SVG;

let giftData = null;
let recipientName = 'Nadia';
let isDemoMode = false;
let hasVoiceNote = false;
let activeFlow = ['envelope', 'cake', 'polaroids', 'letter', 'finale'];
let currentStepIdx = 0;

// Candle + Mic State
let blownCount = 0;
let wishUnlocked = false;
let micStream = null;
let micAudioCtx = null;
let micAnalyser = null;
let micRaf = null;
let blowEnergyAccum = 0;
let lastBlowOutTime = 0;
let holdInterval = null;
let holdProgress = 0;

// Polaroid State
let polaroidOrder = [];
let viewedPolaroids = new Set();
let polaroidTimer = null;

// Voice Note Player State (Supports real MP3/M4A/OGG + Demo Warm Music-Box Preview)
let vnIsPlaying = false;
let vnDemoTimer = null;
let vnDemoElapsed = 0;
const VN_DEMO_DURATION = 15;
let vnBarEls = [];

// Full-Card Doodle State
let drawModeEnabled = true;
let doodleColor = '#A84457';
let doodleStrokes = [];
let activeStroke = null;
let doodlePointerId = null;

// Confetti
let confettiRaf = null;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getUrlParams() {
  const params = new URLSearchParams(window.location.search);
  const clientSlug = (params.get('c') || 'demo').replace(/[^a-zA-Z0-9_-]/g, '') || 'demo';
  const toParam = (params.get('to') || '').trim();
  return { clientSlug, toParam };
}

function buildWaLink(phone, message) {
  const digits = String(phone || '').replace(/[^\d]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

/* ==========================================================================
   Dynamic 5- or 6-Page Guided Flow (Auto-skips Voice Note if Paket Standar)
   ========================================================================== */
function buildStepDots() {
  stepDotsContainer.innerHTML = activeFlow
    .map((_, idx) => `<span class="step-dot${idx === currentStepIdx ? ' is-active' : ''}" data-step="${idx}"></span>`)
    .join('');
}

function goToStep(stepIdx) {
  const clamped = Math.max(0, Math.min(activeFlow.length - 1, stepIdx));
  const prevId = activeFlow[currentStepIdx];
  const nextId = activeFlow[clamped];

  if (prevId === 'cake' && nextId !== 'cake') {
    stopMicListening();
    stopHoldBlow();
  }
  if (prevId === 'voicenote' && nextId !== 'voicenote') {
    pauseVoiceNote();
  }

  currentStepIdx = clamped;
  storyShell.dataset.page = nextId;

  Object.entries(pageEls).forEach(([id, el]) => {
    const active = id === nextId;
    el.hidden = !active;
    el.classList.toggle('is-active', active);
  });

  Array.from(stepDotsContainer.querySelectorAll('.step-dot')).forEach((dot, idx) => {
    dot.classList.toggle('is-active', idx === clamped);
    dot.classList.toggle('is-done', idx < clamped);
  });

  if (clamped === 0) {
    prevPageBtn.hidden = true;
    backToStudio.hidden = !isDemoMode;
  } else {
    prevPageBtn.hidden = false;
    backToStudio.hidden = true;
  }

  if (nextId === 'finale') {
    requestAnimationFrame(() => resizeDoodleCanvas());
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function applyRecipientName(name) {
  recipientName = (name || giftData?.recipientName || 'Kamu').slice(0, 28);
  document.title = `Selamat Ulang Tahun, ${recipientName} — R.space`;
  document.getElementById('envelopeRecipientName').textContent = recipientName;
  document.getElementById('cakeRecipientName').textContent = recipientName;
  document.getElementById('vnRecipientName').textContent = recipientName;
  document.getElementById('finaleRecipientName').textContent = recipientName;
  scrapbookReplyLabel.textContent = `BALASAN & TANDA TANGAN ${recipientName.toUpperCase()}`;
  if (isDemoMode) demoNameInput.value = recipientName;
}

function renderGift(data, overrideName) {
  giftData = data;
  isDemoMode = Boolean(data.isDemo);

  const vnCfg = data.voiceNote || {};
  hasVoiceNote = Boolean(vnCfg.enabled && (vnCfg.audioUrl || isDemoMode));
  activeFlow = hasVoiceNote
    ? ['envelope', 'cake', 'polaroids', 'voicenote', 'letter', 'finale']
    : ['envelope', 'cake', 'polaroids', 'letter', 'finale'];
  buildStepDots();

  // Page 1 & 2
  document.getElementById('envelopeDate').textContent = data.eventDate || '';
  document.getElementById('envelopeNote').textContent = data.envelopeNote || '';
  document.getElementById('peekTitle').textContent = data.cakeHeading || 'Selamat Ulang Tahun';
  document.getElementById('envelopeSenderName').textContent = data.senderName || '';
  document.getElementById('ageBadge').textContent = data.age ? `${data.age} Tahun` : 'Hari Spesial';
  document.getElementById('cakeSubtext').textContent = data.cakeSubtext || '';
  wishUnlockedText.textContent = data.wishUnlockedText || '';

  // Page 3 CTA adapts cleanly depending on whether VN Add-on is active
  afterPolaroidLabel.textContent = hasVoiceNote ? 'Dengar Pesan Suara' : 'Buka Surat Untukmu';

  // Page 4 (Add-on Voice Note)
  if (hasVoiceNote) {
    document.getElementById('vnTitle').textContent = vnCfg.title || `Side A · Pesan Suara dari ${data.senderName || ''}`;
    document.getElementById('vnSubtitle').textContent = vnCfg.subtitle || '';
    document.getElementById('vnSenderTag').textContent = `Dari ${data.senderName || ''}`;
    vnDurationTime.textContent = vnCfg.durationLabel || '0:15';
    if (vnCfg.audioUrl) {
      vnAudioEl.src = vnCfg.audioUrl;
      vnDemoCaption.hidden = true;
    } else {
      vnAudioEl.removeAttribute('src');
      vnDemoCaption.textContent = vnCfg.demoNote || '';
      vnDemoCaption.hidden = !vnCfg.demoNote;
    }
    initWaveformBars();
  }

  // Page 5: Letter
  document.getElementById('letterDateTop').textContent = data.eventDate || '';
  document.getElementById('letterGreeting').textContent = data.letterGreeting || '';
  document.getElementById('letterBody').innerHTML = (data.letterParagraphs || [])
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');
  document.getElementById('letterClosing').textContent = data.letterClosing || '';
  document.getElementById('letterSenderName').textContent = data.senderName || '';

  // Page 6: Finale
  document.getElementById('finaleBadge').textContent = data.age
    ? `${data.age} Tahun · 3/3 Lilin Ditiup`
    : 'Hari Spesial · 3/3 Lilin Ditiup';
  document.getElementById('finaleDate').textContent = data.eventDate || '';
  document.getElementById('finaleQuoteText').textContent = `"${data.letterHighlight || data.letterParagraphs?.[0] || ''}"`;
  document.getElementById('finaleSenderName').textContent = data.senderName || '';
  document.getElementById('doodleSenderTarget').textContent = data.senderName || 'pengirim';
  finaleVnBadge.hidden = !hasVoiceNote;
  replyNoteInput.value = data.replyDefaultNote || '';
  scrapbookReplyLive.textContent = data.replyDefaultNote || 'Tulis balasan singkatmu di bawah...';

  applyRecipientName(overrideName || data.recipientName);

  // Polaroids
  polaroidOrder = (data.polaroids || []).map((item, idx) => ({ ...item, idx }));
  viewedPolaroids = new Set([0]);
  renderPolaroids();
  renderFinaleCollage(data.polaroids || []);

  // Demo Bar
  demoStudioBar.hidden = !isDemoMode;
  backToStudio.hidden = !isDemoMode;
  if (isDemoMode) {
    studioOrderBtn.href = buildWaLink(
      data.studioOrderWhatsapp,
      data.studioOrderMessage || 'Halo R.space! Aku mau pesan Ucapan Ultah Korean Stationery.'
    );
  }
}

/* ==========================================================================
   PAGE 1: Envelope Opening
   ========================================================================== */
function openEnvelope() {
  if (activeFlow[currentStepIdx] !== 'envelope') return;
  sfx.paperFlip();
  envelopeCard.classList.add('is-opening');

  window.setTimeout(() => envelopeCard.classList.add('is-leaving'), 360);
  window.setTimeout(() => {
    envelopeCard.classList.remove('is-opening', 'is-leaving');
    sfx.tap(540);
    goToStep(1);
  }, 600);
}

/* ==========================================================================
   PAGE 2: Candle Blow-Out (Real Mic + Hold-to-Blow + Tap)
   ========================================================================== */
function updateFlameWind(strength) {
  const clamped = Math.max(0, Math.min(1, strength));
  micMeterFill.style.transform = `scaleX(${Math.max(0.04, clamped)})`;

  candleBtns.forEach((btn) => {
    if (btn.classList.contains('is-blown')) return;
    const flame = btn.querySelector('.flame');
    if (!flame) return;
    if (clamped > 0.12) {
      btn.classList.add('is-windy');
      flame.style.transform = `rotate(${clamped * 28}deg) scaleY(${Math.max(0.55, 1 - clamped * 0.35)})`;
    } else {
      btn.classList.remove('is-windy');
      flame.style.transform = '';
    }
  });
}

function blowCandle(btn) {
  if (!btn || btn.classList.contains('is-blown')) return;
  btn.classList.add('is-blown');
  btn.classList.remove('is-windy');
  btn.setAttribute('aria-pressed', 'true');
  const flame = btn.querySelector('.flame');
  if (flame) flame.style.transform = '';

  blownCount += 1;
  sfx.blowCandle();
  blowHint.textContent = `Lilin ditiup: ${blownCount} / 3 · ${blownCount < 3 ? 'Tiup lagi atau ketuk lilin!' : 'Semua lilin padam!'}`;
  candleCounterMic.textContent = `${blownCount} / 3`;

  if (blownCount >= 3 && !wishUnlocked) {
    unlockWish();
  }
}

function blowNextCandle() {
  const next = candleBtns.find((b) => !b.classList.contains('is-blown'));
  if (next) blowCandle(next);
}

function unlockWish() {
  wishUnlocked = true;
  stopMicListening();
  stopHoldBlow();
  blowControls.hidden = true;
  wishBanner.hidden = false;
  sfx.birthdayChime();
  launchConfetti();
}

async function startMicListening() {
  if (micStream) {
    stopMicListening();
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    blowHint.textContent = 'Mic tidak didukung di browser ini — pakai tombol Tahan untuk Tiup atau ketuk lilinnya!';
    return;
  }
  try {
    micBlowLabel.textContent = 'Meminta izin mic...';
    micStream = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
    });
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    micAudioCtx = new AudioCtx();
    if (micAudioCtx.state === 'suspended') await micAudioCtx.resume();
    micAnalyser = micAudioCtx.createAnalyser();
    micAnalyser.fftSize = 256;
    micAnalyser.smoothingTimeConstant = 0.55;
    micAudioCtx.createMediaStreamSource(micStream).connect(micAnalyser);

    micMeter.hidden = false;
    micStatusLabel.textContent = 'Mic aktif — dekatkan & tiup layar HP!';
    micBlowLabel.textContent = 'Matikan Mic';
    blowEnergyAccum = 0;

    const dataArray = new Uint8Array(micAnalyser.frequencyBinCount);
    const monitorBlow = () => {
      if (!micAnalyser || wishUnlocked) return;
      micAnalyser.getByteFrequencyData(dataArray);
      let sum = 0;
      for (let i = 2; i < 48; i++) sum += dataArray[i];
      const normalized = Math.min(1, Math.max(0, (sum / 46 - 18) / 78));
      updateFlameWind(normalized);
      const now = performance.now();
      if (normalized > 0.34) {
        blowEnergyAccum += normalized;
        if (blowEnergyAccum >= 4.2 && now - lastBlowOutTime > 360) {
          blowEnergyAccum = 0;
          lastBlowOutTime = now;
          blowNextCandle();
        }
      } else {
        blowEnergyAccum = Math.max(0, blowEnergyAccum - 0.35);
      }
      micRaf = requestAnimationFrame(monitorBlow);
    };
    micRaf = requestAnimationFrame(monitorBlow);
  } catch (_) {
    stopMicListening();
    blowHint.textContent = 'Izin mic tidak aktif — tenang, pakai tombol "Tahan untuk Tiup" atau ketuk lilinnya!';
  }
}

function stopMicListening() {
  if (micRaf) cancelAnimationFrame(micRaf);
  micRaf = null;
  if (micStream) micStream.getTracks().forEach((t) => t.stop());
  micStream = null;
  if (micAudioCtx) micAudioCtx.close().catch(() => {});
  micAudioCtx = null;
  micAnalyser = null;
  micMeter.hidden = true;
  micBlowLabel.textContent = 'Aktifkan Mic & Tiup Lilin';
  updateFlameWind(0);
}

function startHoldBlow(e) {
  if (wishUnlocked) return;
  if (e && e.button !== undefined && e.button !== 0) return;
  stopHoldBlow();
  micMeter.hidden = false;
  micStatusLabel.textContent = 'Menahan tiupan...';
  holdProgress = 0.25;
  updateFlameWind(holdProgress);
  holdInterval = window.setInterval(() => {
    holdProgress = Math.min(1, holdProgress + 0.14);
    updateFlameWind(holdProgress);
    if (holdProgress >= 0.85) {
      blowNextCandle();
      holdProgress = 0.3;
    }
  }, 90);
}

function stopHoldBlow() {
  if (holdInterval) clearInterval(holdInterval);
  holdInterval = null;
  if (!micStream) {
    micMeter.hidden = true;
    updateFlameWind(0);
  }
}

/* ==========================================================================
   PAGE 3: Instax Square Polaroids (1:1 Swipe & Interruptible Tap)
   ========================================================================== */
function renderPolaroids() {
  if (!polaroidOrder.length) return;
  polaroidDeck.innerHTML = '';
  const total = polaroidOrder.length;
  const activeIdx = polaroidOrder[0].idx;
  viewedPolaroids.add(activeIdx);
  deckCounter.textContent = `${activeIdx + 1} / ${total}`;

  const seenAll = viewedPolaroids.size >= total;
  afterPolaroidBtn.hidden = viewedPolaroids.size < 2;
  nextPolaroidBtn.querySelector('span').textContent = seenAll
    ? 'Putar Foto Lagi'
    : `Lihat Foto Berikutnya (${viewedPolaroids.size}/${total})`;

  polaroidOrder.slice(0, 3).forEach((item, pos) => {
    const card = document.createElement('article');
    card.className = 'polaroid-card';
    card.dataset.pos = String(pos);
    const fitMode = item.fit === 'contain' ? 'contain' : 'cover';
    const posStyle =
      item.position === 'bottom'
        ? 'object-position: 50% 80%;'
        : item.position === 'center'
          ? 'object-position: 50% 50%;'
          : 'object-position: 50% 25%;';

    card.innerHTML = `
      <span class="polaroid-tape" aria-hidden="true"></span>
      <div class="polaroid-frame">
        <img src="${escapeHtml(item.imageUrl)}" data-fit="${fitMode}" style="${posStyle}" alt="${escapeHtml(item.caption)}" loading="eager" />
      </div>
      <div class="polaroid-meta">
        <span class="polaroid-date">${escapeHtml(item.date || '')}</span>
        <p class="polaroid-caption">${escapeHtml(item.caption || '')}</p>
      </div>
    `;
    if (pos === 0) attachPolaroidSwipe(card);
    polaroidDeck.appendChild(card);
  });
}

function advancePolaroid(direction = -1) {
  if (polaroidOrder.length <= 1) return;
  if (polaroidTimer) {
    clearTimeout(polaroidTimer);
    polaroidTimer = null;
    polaroidOrder.push(polaroidOrder.shift());
    renderPolaroids();
  }
  const topCard = polaroidDeck.querySelector('.polaroid-card[data-pos="0"]');
  sfx.paperFlip();
  if (topCard) {
    topCard.style.transition = 'transform 200ms cubic-bezier(0.23, 1, 0.32, 1), opacity 180ms ease-out';
    topCard.style.transform = `translate3d(${direction * 140}px, -12px, 0) rotate(${direction * 12}deg)`;
    topCard.style.opacity = '0';
  }
  polaroidTimer = window.setTimeout(() => {
    polaroidTimer = null;
    polaroidOrder.push(polaroidOrder.shift());
    renderPolaroids();
  }, 175);
}

function attachPolaroidSwipe(cardEl) {
  let pointerId = null, startX = 0, startTime = 0, dx = 0, moved = false;
  cardEl.addEventListener('pointerdown', (e) => {
    if (pointerId !== null || (e.button !== undefined && e.button !== 0)) return;
    pointerId = e.pointerId; startX = e.clientX; startTime = performance.now(); dx = 0; moved = false;
    cardEl.classList.add('is-dragging');
    try { cardEl.setPointerCapture(e.pointerId); } catch (_) {}
  });
  cardEl.addEventListener('pointermove', (e) => {
    if (e.pointerId !== pointerId) return;
    dx = e.clientX - startX;
    if (Math.abs(dx) > 6) moved = true;
    cardEl.style.transform = `translate3d(${dx}px, ${Math.abs(dx) * -0.05}px, 0) rotate(${dx * 0.06 - 1.4}deg)`;
  });
  const endSwipe = (e) => {
    if (e.pointerId !== pointerId) return;
    pointerId = null; cardEl.classList.remove('is-dragging');
    const vel = Math.abs(dx) / Math.max(16, performance.now() - startTime);
    if (!moved) { advancePolaroid(-1); return; }
    if (Math.abs(dx) >= 72 || vel > 0.36) advancePolaroid(dx >= 0 ? 1 : -1);
    else cardEl.style.transform = 'translate3d(0, 0, 0) rotate(-1.4deg)';
  };
  cardEl.addEventListener('pointerup', endSwipe);
  cardEl.addEventListener('pointercancel', endSwipe);
}

/* ==========================================================================
   PAGE 4 (ADD-ON UPSELL): VINTAGE MINI-CASSETTE VOICE NOTE PLAYER
   ========================================================================== */
function initWaveformBars() {
  const heights = [36, 58, 82, 46, 70, 94, 62, 42, 86, 68, 52, 90, 74, 48, 64, 40];
  vnWaveform.innerHTML = heights
    .map((h, i) => `<span class="vn-bar" style="--bar-h:${h}%;--bar-delay:${(i % 5) * 95}ms;"></span>`)
    .join('');
  vnBarEls = Array.from(vnWaveform.querySelectorAll('.vn-bar'));
  updateWaveformProgress(0);
}

function updateWaveformProgress(ratio) {
  const filledCount = Math.round(Math.max(0, Math.min(1, ratio)) * vnBarEls.length);
  vnBarEls.forEach((bar, idx) => {
    bar.classList.toggle('is-filled', idx < filledCount);
  });
}

function playDemoWarmPhrase(stepSec) {
  // Soft nostalgic warm music-box chime notes every 2s during demo VN preview
  if (!sfx.isEnabled()) return;
  const ctx = sfx.ensureContext();
  if (!ctx) return;
  const notes = [523.25, 587.33, 659.25, 698.46, 659.25, 587.33, 523.25, 392.0];
  const freq = notes[stepSec % notes.length];
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.055, now + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.85);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.9);
}

function toggleVoiceNote() {
  if (vnIsPlaying) {
    pauseVoiceNote();
  } else {
    playVoiceNote();
  }
}

function playVoiceNote() {
  const hasRealAudio = Boolean(giftData?.voiceNote?.audioUrl);
  vnIsPlaying = true;
  cassetteShell.classList.add('is-playing');
  vnPlayBtn.setAttribute('aria-pressed', 'true');
  vnPlayIcon.innerHTML = PAUSE_SVG;

  if (hasRealAudio) {
    vnAudioEl.play().catch(() => pauseVoiceNote());
  } else {
    // Demo Mode: realistic cassette preview playback with warm music-box shimmer
    if (vnDemoElapsed >= VN_DEMO_DURATION) vnDemoElapsed = 0;
    playDemoWarmPhrase(Math.floor(vnDemoElapsed));
    vnDemoTimer = window.setInterval(() => {
      vnDemoElapsed += 0.25;
      if (Math.abs(vnDemoElapsed % 1.5) < 0.01) {
        playDemoWarmPhrase(Math.floor(vnDemoElapsed));
      }
      vnCurrentTime.textContent = formatTime(vnDemoElapsed);
      updateWaveformProgress(vnDemoElapsed / VN_DEMO_DURATION);
      if (vnDemoElapsed >= VN_DEMO_DURATION) {
        pauseVoiceNote();
        vnDemoElapsed = 0;
        vnCurrentTime.textContent = '0:00';
        updateWaveformProgress(0);
      }
    }, 250);
  }
}

function pauseVoiceNote() {
  vnIsPlaying = false;
  cassetteShell.classList.remove('is-playing');
  vnPlayBtn.setAttribute('aria-pressed', 'false');
  vnPlayIcon.innerHTML = PLAY_SVG;
  if (vnDemoTimer) {
    clearInterval(vnDemoTimer);
    vnDemoTimer = null;
  }
  if (!vnAudioEl.paused) {
    vnAudioEl.pause();
  }
}

vnAudioEl.addEventListener('loadedmetadata', () => {
  if (Number.isFinite(vnAudioEl.duration)) {
    vnDurationTime.textContent = formatTime(vnAudioEl.duration);
  }
});
vnAudioEl.addEventListener('timeupdate', () => {
  if (!Number.isFinite(vnAudioEl.duration) || !vnAudioEl.duration) return;
  vnCurrentTime.textContent = formatTime(vnAudioEl.currentTime);
  updateWaveformProgress(vnAudioEl.currentTime / vnAudioEl.duration);
});
vnAudioEl.addEventListener('ended', () => {
  pauseVoiceNote();
  vnCurrentTime.textContent = '0:00';
  updateWaveformProgress(0);
});

/* ==========================================================================
   PAGE 6: FULL-CARD DRAWABLE SCRAPBOOK FINALE + SMART PHOTO CROP + PNG EXPORT
   ========================================================================== */
function renderFinaleCollage(items) {
  const rots = ['-2.4deg', '1.8deg', '-1.6deg'];
  finaleCollage.innerHTML = items
    .slice(0, 3)
    .map((item, idx) => {
      const fitMode = item.fit === 'contain' ? 'contain' : 'cover';
      const posStyle =
        item.position === 'bottom'
          ? 'object-position: 50% 80%;'
          : item.position === 'center'
            ? 'object-position: 50% 50%;'
            : 'object-position: 50% 25%;';
      return `
        <figure class="mini-polaroid" style="--mini-rot:${rots[idx % rots.length]}; margin:0;">
          <div class="mini-polaroid__img">
            <img src="${escapeHtml(item.imageUrl)}" data-fit="${fitMode}" style="${posStyle}" alt="${escapeHtml(item.caption)}" />
          </div>
          <figcaption class="mini-polaroid__date">${escapeHtml(item.date || '')}</figcaption>
        </figure>
      `;
    })
    .join('');
}

function setDrawMode(enabled) {
  drawModeEnabled = Boolean(enabled);
  scrapbookStage.classList.toggle('is-drawable', drawModeEnabled);
  drawModeToggle.classList.toggle('is-drawing', drawModeEnabled);
  drawModeToggle.setAttribute('aria-pressed', String(drawModeEnabled));
  drawModeLabel.textContent = drawModeEnabled ? 'Mode Coret: ON' : 'Mode Scroll';
}

function resizeDoodleCanvas() {
  const rect = scrapbookStage.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const nextW = Math.round(rect.width * dpr);
  const nextH = Math.round(rect.height * dpr);
  if (doodleCanvas.width !== nextW || doodleCanvas.height !== nextH) {
    doodleCanvas.width = nextW;
    doodleCanvas.height = nextH;
  }
  redrawDoodleCanvas();
}

function redrawDoodleCanvas() {
  const ctx = doodleCanvas.getContext('2d');
  if (!ctx) return;
  const w = doodleCanvas.width, h = doodleCanvas.height;
  ctx.clearRect(0, 0, w, h);
  doodlePlaceholder.hidden = doodleStrokes.length > 0;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (const stroke of doodleStrokes) {
    if (!stroke.points.length) continue;
    ctx.strokeStyle = stroke.color;
    ctx.lineWidth = Math.max(3.5, w * 0.008);
    ctx.beginPath();
    const p0 = stroke.points[0];
    ctx.moveTo(p0.x * w, p0.y * h);
    if (stroke.points.length === 1) {
      ctx.lineTo(p0.x * w + 0.1, p0.y * h + 0.1);
    } else {
      for (let i = 1; i < stroke.points.length; i++) {
        const prev = stroke.points[i - 1], curr = stroke.points[i];
        ctx.quadraticCurveTo(prev.x * w, prev.y * h, ((prev.x + curr.x) / 2) * w, ((prev.y + curr.y) / 2) * h);
      }
      const last = stroke.points[stroke.points.length - 1];
      ctx.lineTo(last.x * w, last.y * h);
    }
    ctx.stroke();
  }
}

function getNormalizedPoint(clientX, clientY) {
  const rect = doodleCanvas.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width))),
    y: Math.max(0, Math.min(1, (clientY - rect.top) / Math.max(1, rect.height))),
  };
}

doodleCanvas.addEventListener('pointerdown', (e) => {
  if (!drawModeEnabled || doodlePointerId !== null || (e.button !== undefined && e.button !== 0)) return;
  e.preventDefault();
  resizeDoodleCanvas();
  doodlePointerId = e.pointerId;
  activeStroke = { color: doodleColor, points: [getNormalizedPoint(e.clientX, e.clientY)] };
  doodleStrokes.push(activeStroke);
  try { doodleCanvas.setPointerCapture(e.pointerId); } catch (_) {}
  redrawDoodleCanvas();
});

doodleCanvas.addEventListener('pointermove', (e) => {
  if (e.pointerId !== doodlePointerId || !activeStroke) return;
  e.preventDefault();
  activeStroke.points.push(getNormalizedPoint(e.clientX, e.clientY));
  redrawDoodleCanvas();
});

const endDraw = (e) => { if (e.pointerId !== doodlePointerId) return; doodlePointerId = null; activeStroke = null; };
doodleCanvas.addEventListener('pointerup', endDraw);
doodleCanvas.addEventListener('pointercancel', endDraw);
doodleCanvas.addEventListener('touchstart', (e) => { if (drawModeEnabled) e.preventDefault(); }, { passive: false });
doodleCanvas.addEventListener('touchmove', (e) => { if (drawModeEnabled) e.preventDefault(); }, { passive: false });

if (typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(() => {
    if (activeFlow[currentStepIdx] === 'finale') resizeDoodleCanvas();
  }).observe(scrapbookStage);
}

drawModeToggle.addEventListener('click', () => { sfx.tap(drawModeEnabled ? 380 : 520); setDrawMode(!drawModeEnabled); });
replyNoteInput.addEventListener('input', () => {
  scrapbookReplyLive.textContent = replyNoteInput.value.trim() || 'Tulis balasan singkatmu di bawah...';
  requestAnimationFrame(() => resizeDoodleCanvas());
});

swatchBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    sfx.tap(480);
    doodleColor = btn.dataset.color || '#A84457';
    if (!drawModeEnabled) setDrawMode(true);
    swatchBtns.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-checked', String(active));
    });
  });
});
undoDoodleBtn.addEventListener('click', () => { if (!doodleStrokes.length) return; sfx.tap(360); doodleStrokes.pop(); redrawDoodleCanvas(); });
clearDoodleBtn.addEventListener('click', () => { if (!doodleStrokes.length) return; sfx.tap(320); doodleStrokes = []; redrawDoodleCanvas(); });

/* ==========================================================================
   Korean Stationery PNG Compositor (Anti-Stretch Photos + Anti-Overflow Text)
   ========================================================================== */
function loadImageUrl(url) {
  return new Promise((resolve) => {
    if (!url) { resolve(null); return; }
    const img = new Image();
    try {
      const resolved = new URL(url, window.location.href);
      if (resolved.origin !== window.location.origin) {
        img.crossOrigin = 'anonymous';
      }
    } catch (_) {}
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function resolveCanvasImage(url, existingImgEl) {
  if (existingImgEl && existingImgEl.complete && existingImgEl.naturalWidth > 0) {
    return Promise.resolve(existingImgEl);
  }
  return loadImageUrl(url);
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawImageSmart(ctx, img, dx, dy, dw, dh, fit = 'cover', position = 'top') {
  const iw = img.naturalWidth || img.width || dw;
  const ih = img.naturalHeight || img.height || dh;
  if (!iw || !ih) return;
  ctx.save();
  drawRoundedRect(ctx, dx, dy, dw, dh, 4);
  ctx.clip();
  if (fit === 'contain') {
    ctx.fillStyle = '#F7F0E4';
    ctx.fillRect(dx, dy, dw, dh);
    const scale = Math.min(dw / iw, dh / ih);
    const rw = iw * scale, rh = ih * scale;
    ctx.drawImage(img, dx + (dw - rw) / 2, dy + (dh - rh) / 2, rw, rh);
  } else {
    const imgRatio = iw / ih, boxRatio = dw / dh;
    let sx = 0, sy = 0, sw = iw, sh = ih;
    const focusY = position === 'bottom' ? 0.8 : position === 'center' ? 0.5 : 0.25;
    if (imgRatio > boxRatio) {
      sw = ih * boxRatio; sx = (iw - sw) / 2;
    } else {
      sh = iw / boxRatio; sy = Math.max(0, Math.min(ih - sh, (ih - sh) * focusY));
    }
    ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
  }
  ctx.restore();
}

function computeWrappedLines(ctx, text, maxWidth, maxLines = 4) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let current = '';
  for (const w of words) {
    const cand = current ? `${current} ${w}` : w;
    if (ctx.measureText(cand).width <= maxWidth) current = cand;
    else if (current) { lines.push(current); current = w; }
    else {
      let chunk = '';
      for (const ch of w) {
        if (ctx.measureText(chunk + ch).width > maxWidth && chunk) { lines.push(chunk); chunk = ch; }
        else chunk += ch;
      }
      current = chunk;
    }
    if (lines.length >= maxLines) break;
  }
  if (current && lines.length < maxLines) lines.push(current);
  return lines;
}

function drawFittedWrappedText(ctx, text, x, y, maxWidth, {
  fontFamily, fontWeight = '600', fontStyle = '', startSize = 26, minSize = 14,
  lineHeightRatio = 1.28, maxLines = 2, align = 'center', color = '#2E2320', verticalCenterInHeight = 0,
}) {
  let size = startSize, lines = [];
  const prefix = fontStyle ? `${fontStyle} ` : '';
  while (size >= minSize) {
    ctx.font = `${prefix}${fontWeight} ${size}px ${fontFamily}`;
    lines = computeWrappedLines(ctx, text, maxWidth, maxLines + 1);
    if (lines.length <= maxLines && lines.every((l) => ctx.measureText(l).width <= maxWidth)) break;
    size -= 2;
  }
  ctx.font = `${prefix}${fontWeight} ${size}px ${fontFamily}`;
  lines = computeWrappedLines(ctx, text, maxWidth, maxLines);
  const lineH = Math.round(size * lineHeightRatio);
  const startY = verticalCenterInHeight ? y + (verticalCenterInHeight - lines.length * lineH) / 2 + size * 0.82 : y;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  lines.forEach((line, idx) => ctx.fillText(line, x, startY + idx * lineH, maxWidth));
}

async function generateScrapbookPng() {
  const W = 780, H = 1140;
  const cardX = 44, cardY = 48, cardW = W - 88, cardH = H - 96;
  const out = document.createElement('canvas');
  out.width = W; out.height = H;
  const ctx = out.getContext('2d');

  // Linen paper background + soft watercolor corner washes
  ctx.fillStyle = '#F5EEE5';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(243, 212, 214, 0.56)';
  ctx.beginPath(); ctx.arc(100, 110, 220, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(246, 226, 192, 0.52)';
  ctx.beginPath(); ctx.arc(690, 990, 240, 0, Math.PI * 2); ctx.fill();

  // Cotton ivory stationery card + delicate double inner border
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 28);
  ctx.fillStyle = '#FCF8F0';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(98, 72, 60, 0.2)';
  ctx.stroke();

  drawRoundedRect(ctx, cardX + 14, cardY + 14, cardW - 28, cardH - 28, 18);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(182, 146, 108, 0.34)';
  ctx.stroke();

  // Washi tape
  ctx.save();
  ctx.translate(W / 2, cardY);
  ctx.rotate(-0.035);
  ctx.fillStyle = 'rgba(226, 200, 152, 0.62)';
  ctx.fillRect(-74, -13, 148, 26);
  ctx.restore();

  // Reuse already-loaded DOM images when available (instant + zero 403/CORS failures!)
  const domBotanical = document.querySelector('.botanical-sprig--finale');
  const domPolaroidImgs = Array.from(finaleCollage.querySelectorAll('img'));
  const [botImg, ...polaroidImgs] = await Promise.all([
    resolveCanvasImage('./assets/botanical.webp', domBotanical),
    ...(giftData?.polaroids || []).slice(0, 3).map((p, i) => resolveCanvasImage(p.imageUrl, domPolaroidImgs[i])),
  ]);

  if (botImg) {
    ctx.save();
    ctx.globalAlpha = 0.68;
    ctx.translate(cardX + 58, cardY + 84);
    ctx.rotate(-0.24);
    ctx.drawImage(botImg, -42, -62, 84, 124);
    ctx.restore();
  }

  // Age gold pill
  drawRoundedRect(ctx, W / 2 - 144, 88, 288, 36, 18);
  ctx.fillStyle = '#F9F0DE';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(200, 155, 84, 0.5)';
  ctx.stroke();
  const ageText = giftData?.age ? `${giftData.age} TAHUN · 3/3 LILIN DITIUP` : 'HARI SPESIAL · 3/3 LILIN DITIUP';
  drawFittedWrappedText(ctx, ageText, W / 2, 111, 260, {
    fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: '700', startSize: 13, minSize: 11, maxLines: 1, color: '#6B5125',
  });

  // Editorial Serif Title
  drawFittedWrappedText(ctx, `Scrapbook Momen ${recipientName}`, W / 2, 174, cardW - 96, {
    fontFamily: '"Cormorant Garamond", Georgia, serif', fontStyle: 'italic', fontWeight: '600', startSize: 44, minSize: 26, maxLines: 1, color: '#2E2320',
  });
  drawFittedWrappedText(ctx, (giftData?.eventDate || '').toUpperCase(), W / 2, 206, cardW - 96, {
    fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: '700', startSize: 13, minSize: 11, maxLines: 1, color: '#736058',
  });

  // 3 Square Watercolor Polaroids
  const polaroids = (giftData?.polaroids || []).slice(0, 3);
  const pW = 192, pH = 224, sq = pW - 20;
  const pTop = 238;
  const startX = (W - (pW * 3 + 22 * 2)) / 2;
  const rots = [-0.038, 0.026, -0.03];
  polaroids.forEach((p, idx) => {
    const cx = startX + idx * (pW + 22) + pW / 2;
    const cy = pTop + pH / 2;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rots[idx % rots.length]);
    drawRoundedRect(ctx, -pW / 2, -pH / 2, pW, pH, 8);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'rgba(98, 72, 60, 0.18)';
    ctx.stroke();
    if (polaroidImgs[idx]) {
      drawImageSmart(ctx, polaroidImgs[idx], -sq / 2, -pH / 2 + 10, sq, sq, p.fit || 'cover', p.position || 'center');
    }
    ctx.fillStyle = '#736058';
    ctx.font = '700 12px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(p.date || '', 0, pH / 2 - 16, sq);
    ctx.restore();
  });

  // Highlighted Quote Box (Strict Inner Padding -> Zero Offside!)
  const qX = 86, qY = 492, qW = W - 172, qH = 122;
  drawRoundedRect(ctx, qX, qY, qW, qH, 16);
  ctx.fillStyle = '#FAF0EE';
  ctx.fill();
  ctx.setLineDash([6, 5]);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = 'rgba(168, 68, 87, 0.36)';
  ctx.stroke();
  ctx.setLineDash([]);

  const quote = `"${giftData?.letterHighlight || 'Kamu pantas dirayakan, hari ini dan seterusnya.'}"`;
  drawFittedWrappedText(ctx, quote, W / 2, qY + 12, qW - 64, {
    fontFamily: '"Cormorant Garamond", Georgia, serif', fontStyle: 'italic', fontWeight: '600',
    startSize: 27, minSize: 18, lineHeightRatio: 1.22, maxLines: 2, color: '#2E2320', verticalCenterInHeight: 70,
  });
  const quoteFooter = hasVoiceNote
    ? `— ${giftData?.senderName || ''} · Disertai Pesan Suara`
    : `— ${giftData?.senderName || ''}`;
  drawFittedWrappedText(ctx, quoteFooter, W / 2, qY + qH - 18, qW - 64, {
    fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: '600', startSize: 14, minSize: 11, maxLines: 1, color: '#736058',
  });

  // Recipient Reply Box
  const rX = 86, rY = 638, rW = W - 172, rH = 380;
  drawRoundedRect(ctx, rX, rY, rW, rH, 18);
  ctx.fillStyle = '#FFFDF9';
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = 'rgba(98, 72, 60, 0.2)';
  ctx.stroke();

  drawFittedWrappedText(ctx, `BALASAN & TANDA TANGAN ${recipientName.toUpperCase()}`, rX + 24, rY + 34, rW - 48, {
    fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: '700', startSize: 13, minSize: 11, maxLines: 1, align: 'left', color: '#A84457',
  });

  const noteText = replyNoteInput.value.trim() || 'Makasih banyak ya untuk kado ulang tahunnya!';
  drawFittedWrappedText(ctx, noteText, rX + 24, rY + 68, rW - 48, {
    fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: '500', startSize: 18, minSize: 14, lineHeightRatio: 1.48, maxLines: 4, align: 'left', color: '#2E2320',
  });

  if (doodleStrokes.length === 0) {
    drawFittedWrappedText(ctx, `~ Ditandatangani oleh ${recipientName} ~`, W / 2, rY + rH - 64, rW - 60, {
      fontFamily: '"Cormorant Garamond", Georgia, serif', fontStyle: 'italic', fontWeight: '600', startSize: 24, minSize: 17, maxLines: 1, color: 'rgba(115, 96, 88, 0.5)',
    });
  }

  // Footer stamp
  drawFittedWrappedText(
    ctx,
    isDemoMode ? 'Scrapbook Kenangan · R.space Korean Stationery' : `Scrapbook Kenangan · ${giftData?.senderName || ''} & ${recipientName}`,
    W / 2,
    1060,
    cardW - 64,
    { fontFamily: '"Plus Jakarta Sans", sans-serif', fontWeight: '600', startSize: 13, minSize: 11, maxLines: 1, color: '#8A766D' }
  );

  // Build piecewise-linear Y landmark mapper so strokes drawn on Polaroids/Quote/Reply stay 1:1 WYSIWYG across screen sizes
  const stageRect = scrapbookStage.getBoundingClientRect();
  const quoteEl = scrapbookStage.querySelector('.finale-quote');
  const replyEl = scrapbookStage.querySelector('.scrapbook-reply-box');
  let domLandmarks = [0, 1];
  let pngLandmarks = [cardY, cardY + cardH];
  if (stageRect.height > 100 && finaleCollage && quoteEl && replyEl) {
    const cR = finaleCollage.getBoundingClientRect();
    const qR = quoteEl.getBoundingClientRect();
    const rR = replyEl.getBoundingClientRect();
    const rel = (px) => Math.max(0.01, Math.min(0.99, (px - stageRect.top) / stageRect.height));
    const candDom = [0, rel(cR.top), rel(cR.bottom), rel(qR.top), rel(qR.bottom), rel(rR.top), rel(rR.bottom), 1];
    const strictlyIncreasing = candDom.every((v, i) => i === 0 || v > candDom[i - 1] + 0.005);
    if (strictlyIncreasing) {
      domLandmarks = candDom;
      pngLandmarks = [cardY, pTop, pTop + pH, qY, qY + qH, rY, rY + rH, cardY + cardH];
    }
  }
  const mapStrokeY = (ny) => {
    const clamped = Math.max(0, Math.min(1, ny));
    for (let i = 0; i < domLandmarks.length - 1; i++) {
      if (clamped <= domLandmarks[i + 1] || i === domLandmarks.length - 2) {
        const span = Math.max(0.0001, domLandmarks[i + 1] - domLandmarks[i]);
        const t = (clamped - domLandmarks[i]) / span;
        return pngLandmarks[i] + t * (pngLandmarks[i + 1] - pngLandmarks[i]);
      }
    }
    return cardY + clamped * cardH;
  };

  // WYSIWYG Full-Card Crayon Strokes Overlay
  if (doodleStrokes.length > 0) {
    ctx.save();
    drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 28);
    ctx.clip();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const stroke of doodleStrokes) {
      if (!stroke.points.length) continue;
      ctx.strokeStyle = stroke.color;
      ctx.lineWidth = 6;
      ctx.beginPath();
      const p0 = stroke.points[0];
      ctx.moveTo(cardX + p0.x * cardW, mapStrokeY(p0.y));
      if (stroke.points.length === 1) {
        ctx.lineTo(cardX + p0.x * cardW + 0.1, mapStrokeY(p0.y) + 0.1);
      } else {
        for (let i = 1; i < stroke.points.length; i++) {
          const prev = stroke.points[i - 1], curr = stroke.points[i];
          ctx.quadraticCurveTo(
            cardX + prev.x * cardW,
            mapStrokeY(prev.y),
            cardX + ((prev.x + curr.x) / 2) * cardW,
            mapStrokeY((prev.y + curr.y) / 2)
          );
        }
        const last = stroke.points[stroke.points.length - 1];
        ctx.lineTo(cardX + last.x * cardW, mapStrokeY(last.y));
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  const blob = await new Promise((resolve) => out.toBlob(resolve, 'image/png'));
  return { blob, dataUrl: out.toDataURL('image/png') };
}

function triggerDownload(dataUrl, filename) {
  const a = document.createElement('a');
  a.href = dataUrl; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
}

async function handleShareToWhatsApp() {
  sfx.tap(540);
  const { blob, dataUrl } = await generateScrapbookPng();
  const safeName = recipientName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'ultah';
  const filename = `scrapbook-${safeName}.png`;
  const note = replyNoteInput.value.trim() || `Makasih banyak ya ${giftData?.senderName || ''}!`;
  const waText = `${note}\n\n(Ini hasil scrapbook ultah yang sudah aku coret-coret buat kamu!)`;
  const waHref = buildWaLink(giftData?.replyWhatsappNumber, waText);

  exportPreviewImg.src = dataUrl;
  directWaOpenLink.href = waHref;
  exportResult.hidden = false;

  if (blob && navigator.canShare) {
    try {
      const file = new File([blob], filename, { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) {
        exportStatus.textContent = 'Pilih WhatsApp di menu bagikan untuk langsung kirim gambar Scrapbook + pesan balasanmu!';
        await navigator.share({ title: `Scrapbook Ultah ${recipientName}`, text: waText, files: [file] });
        return;
      }
    } catch (_) {}
  }

  triggerDownload(dataUrl, filename);
  exportStatus.textContent = 'Gambar Scrapbook (.png) sudah tersimpan! Ketuk tombol hijau di bawah untuk buka chat WhatsApp lalu lampirkan fotonya.';
  exportResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

async function handleDownloadOnly() {
  sfx.tap(480);
  const { dataUrl } = await generateScrapbookPng();
  const safeName = recipientName.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'ultah';
  triggerDownload(dataUrl, `scrapbook-${safeName}.png`);
  exportPreviewImg.src = dataUrl;
  const note = replyNoteInput.value.trim() || `Makasih banyak ya ${giftData?.senderName || ''}!`;
  directWaOpenLink.href = buildWaLink(giftData?.replyWhatsappNumber, note);
  exportStatus.textContent = 'Gambar Scrapbook tersimpan ke perangkatmu! Siap dibagikan ke WhatsApp atau Instagram Story.';
  exportResult.hidden = false;
}

/* ==========================================================================
   Soft Blush & Gold Confetti + Reset
   ========================================================================== */
function launchConfetti() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = confettiCanvas.getContext('2d');
  if (!ctx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth, h = window.innerHeight;
  confettiCanvas.width = w * dpr; confettiCanvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = ['#A84457', '#C89B54', '#E8B4BE', '#7EA58E', '#F3D6A4'];
  const pieces = Array.from({ length: 56 }, () => ({
    x: w * 0.5 + (Math.random() - 0.5) * 140, y: h * 0.34,
    vx: (Math.random() - 0.5) * 7.8, vy: -Math.random() * 7.6 - 3.2,
    size: 5 + Math.random() * 5, rot: Math.random() * Math.PI * 2,
    vrot: (Math.random() - 0.5) * 0.2,
    color: colors[Math.floor(Math.random() * colors.length)], life: 1,
  }));

  if (confettiRaf) cancelAnimationFrame(confettiRaf);
  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    let alive = 0;
    for (const p of pieces) {
      p.x += p.vx; p.y += p.vy; p.vy += 0.2; p.vx *= 0.99; p.rot += p.vrot; p.life -= 0.011;
      if (p.life > 0 && p.y < h + 20) {
        alive += 1;
        ctx.save(); ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
        ctx.restore();
      }
    }
    if (alive > 0) confettiRaf = requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, w, h);
  };
  confettiRaf = requestAnimationFrame(tick);
}

function resetStory() {
  sfx.tap(360);
  stopMicListening();
  stopHoldBlow();
  pauseVoiceNote();
  vnDemoElapsed = 0;
  vnCurrentTime.textContent = '0:00';
  updateWaveformProgress(0);

  blownCount = 0;
  wishUnlocked = false;
  blowControls.hidden = false;
  wishBanner.hidden = true;
  blowHint.textContent = 'Lilin ditiup: 0 / 3 · Bisa juga ketuk tiap lilin langsung';
  candleCounterMic.textContent = '0 / 3';
  candleBtns.forEach((btn) => {
    btn.classList.remove('is-blown', 'is-windy');
    btn.setAttribute('aria-pressed', 'false');
    const fl = btn.querySelector('.flame');
    if (fl) fl.style.transform = '';
  });

  if (giftData) {
    polaroidOrder = (giftData.polaroids || []).map((item, idx) => ({ ...item, idx }));
    viewedPolaroids = new Set([0]);
    renderPolaroids();
  }
  exportResult.hidden = true;
  goToStep(0);
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */
waxSealBtn.addEventListener('click', openEnvelope);
openEnvelopeBtn.addEventListener('click', openEnvelope);
prevPageBtn.addEventListener('click', () => { sfx.tap(380); goToStep(currentStepIdx - 1); });

micBlowBtn.addEventListener('click', startMicListening);
holdBlowBtn.addEventListener('pointerdown', startHoldBlow);
holdBlowBtn.addEventListener('pointerup', stopHoldBlow);
holdBlowBtn.addEventListener('pointerleave', stopHoldBlow);
holdBlowBtn.addEventListener('pointercancel', stopHoldBlow);
holdBlowBtn.addEventListener('click', () => { if (!wishUnlocked && holdProgress < 0.35) blowNextCandle(); });
candleBtns.forEach((btn) => btn.addEventListener('click', () => blowCandle(btn)));

toPolaroidBtn.addEventListener('click', () => { sfx.paperFlip(); goToStep(activeFlow.indexOf('polaroids')); });
nextPolaroidBtn.addEventListener('click', () => advancePolaroid(-1));
afterPolaroidBtn.addEventListener('click', () => {
  sfx.paperFlip();
  goToStep(hasVoiceNote ? activeFlow.indexOf('voicenote') : activeFlow.indexOf('letter'));
});

vnPlayBtn.addEventListener('click', toggleVoiceNote);
toLetterFromVnBtn.addEventListener('click', () => { sfx.paperFlip(); goToStep(activeFlow.indexOf('letter')); });
toFinaleBtn.addEventListener('click', () => { sfx.paperFlip(); goToStep(activeFlow.indexOf('finale')); });

shareScrapbookWaBtn.addEventListener('click', handleShareToWhatsApp);
downloadScrapbookBtn.addEventListener('click', handleDownloadOnly);
replayStoryBtn.addEventListener('click', resetStory);

soundToggle.addEventListener('click', () => {
  const next = !sfx.isEnabled();
  sfx.setEnabled(next);
  soundToggle.setAttribute('aria-pressed', String(next));
  soundToggleIcon.innerHTML = next ? ICONS.soundOn : ICONS.soundOff;
  soundToggleLabel.textContent = next ? 'Suara' : 'Mati';
  if (next) sfx.tap(520);
});

demoNameForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const nextName = demoNameInput.value.trim();
  if (!nextName) return;
  sfx.tap(500);
  applyRecipientName(nextName);
  const url = new URL(window.location.href);
  url.searchParams.set('to', nextName);
  window.history.replaceState({}, '', url);
  resetStory();
});

window.addEventListener('resize', () => {
  if (activeFlow[currentStepIdx] === 'finale') resizeDoodleCanvas();
});

async function init() {
  const { clientSlug, toParam } = getUrlParams();
  const dataPath = `../../data/ultah/${clientSlug}.json`;
  try {
    let res = await fetch(dataPath);
    if (!res.ok) res = await fetch('../../data/ultah/demo.json');
    const data = await res.json();
    renderGift(data, toParam);
    goToStep(0);
  } catch (err) {
    console.error('Gagal memuat data ucapan ultah:', err);
  }
}

init();
