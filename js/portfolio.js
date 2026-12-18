import { sfx } from './sfx.js';
import { attachTearGesture } from './gesture.js';
import { ICONS, COLLECTIBLE_ART, BLINDBOX_COVER_ART } from './art.js';

const stage = document.getElementById('stage');
const tearTrack = document.getElementById('tearTrack');
const tearStrip = document.getElementById('tearStrip');
const tearLiner = document.getElementById('tearLiner');
const collectiblesLayer = document.getElementById('collectiblesLayer');
const collectiblesGrid = document.getElementById('collectiblesGrid');
const repackBtn = document.getElementById('repackBtn');
const lampBtn = document.getElementById('lampBtn');
const orderStampBtn = document.getElementById('orderStampBtn');
const soundBtn = document.getElementById('soundBtn');
const soundIcon = document.getElementById('soundIcon');
const soundLabel = document.getElementById('soundLabel');

// Item detail modal elements
const itemModalBackdrop = document.getElementById('itemModalBackdrop');
const itemModalClose = document.getElementById('itemModalClose');
const modalPanelArt = document.getElementById('modalPanelArt');
const modalSerialText = document.getElementById('modalSerialText');
const modalStatusPill = document.getElementById('modalStatusPill');
const modalArtFrame = document.getElementById('modalArtFrame');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalHook = document.getElementById('modalHook');
const modalFeatures = document.getElementById('modalFeatures');
const modalPrice = document.getElementById('modalPrice');
const modalActions = document.getElementById('modalActions');

// Quick order modal elements
const orderModalBackdrop = document.getElementById('orderModalBackdrop');
const orderModalClose = document.getElementById('orderModalClose');
const orderModalActions = document.getElementById('orderModalActions');

let studioData = null;
let tearController = null;
let lastFocusedEl = null;

// Inject authored SVG icons
document.getElementById('repackIcon').innerHTML = ICONS.repack;
document.getElementById('lampIcon').innerHTML = ICONS.lamp;
document.getElementById('stampIcon').innerHTML = ICONS.stamp;
document.getElementById('tearArrowIcon').innerHTML = ICONS.arrowRight;
document.getElementById('boxCoverArt').innerHTML = BLINDBOX_COVER_ART;
document.getElementById('itemModalCloseIcon').innerHTML = ICONS.close;
document.getElementById('orderModalCloseIcon').innerHTML = ICONS.close;
soundIcon.innerHTML = ICONS.soundOn;

const CARD_TILTS = ['-2.6deg', '2.1deg', '-1.6deg', '2.4deg'];
const CARD_OFFSETS = ['-10px', '12px', '-8px', '10px'];
const TINT_MAP = {
  cobalt: 'var(--crayon-cobalt-soft)',
  sage: 'var(--crayon-sage-soft)',
  sunflower: 'var(--crayon-sunflower-soft)',
  rose: 'var(--crayon-rose-soft)',
};

function buildWhatsAppUrl(phone, message) {
  const cleanPhone = String(phone || '').replace(/[^\d]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

function renderStudio(data) {
  studioData = data;
  const { brand, items } = data;

  document.getElementById('boxBrandName').textContent = brand.name;
  document.getElementById('boxSeries').textContent = brand.series;
  document.getElementById('boxTagline').textContent = brand.tagline;
  document.getElementById('boxCountLabel').textContent = `${items.length} KOLEKSI`;
  document.getElementById('footerBrand').textContent = brand.name;
  document.getElementById('footerSub').textContent = brand.subline;
  document.getElementById('footerPrint').textContent = brand.footerNote;

  // Render collectible cards
  collectiblesGrid.innerHTML = '';
  items.forEach((item, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'collectible-card';
    btn.dataset.accent = item.accent || 'cobalt';
    btn.dataset.itemId = item.id;
    btn.style.setProperty('--tilt', CARD_TILTS[index % CARD_TILTS.length]);
    btn.style.setProperty('--offset-y', CARD_OFFSETS[index % CARD_OFFSETS.length]);
    btn.style.setProperty('--delay', `${70 + index * 55}ms`);
    btn.setAttribute('aria-label', `${item.title} — ${item.statusLabel}`);

    const serialLabel = item.seriesTotal ? `NO. ${item.number}` : item.number;
    const statusClass =
      item.status === 'live'
        ? 'status-pill--live'
        : item.status === 'creator'
          ? 'status-pill--creator'
          : 'status-pill--soon';

    btn.innerHTML = `
      <div class="collectible-card__top">
        <span class="collectible-num">${serialLabel}</span>
        <span class="status-pill ${statusClass}">${item.statusLabel}</span>
      </div>
      <div class="collectible-card__art">${COLLECTIBLE_ART[item.art] || COLLECTIBLE_ART.cake}</div>
      <h3 class="collectible-card__title">${item.title}</h3>
      <p class="collectible-card__price">${item.priceLabel}</p>
    `;

    btn.addEventListener('click', () => {
      sfx.paperFlip();
      openItemModal(item, btn);
    });

    collectiblesGrid.appendChild(btn);
  });

  // Render quick order modal CTA buttons
  renderOrderActions();
}

function renderOrderActions() {
  if (!studioData) return;
  const { brand } = studioData;
  const waHref = buildWhatsAppUrl(brand.whatsappNumber, brand.whatsappDefaultMessage);

  let html = `
    <a class="cta-btn cta-btn--primary" href="${waHref}" target="_blank" rel="noopener noreferrer">
      ${ICONS.whatsapp}
      <span>Chat WhatsApp R.space</span>
    </a>
    <a class="cta-btn cta-btn--secondary" href="./demo/ultah/?to=Kamu">
      ${ICONS.external}
      <span>Coba Demo Ucapan Ultah</span>
    </a>
  `;

  if (brand.shopeeUrl) {
    html += `
      <a class="cta-btn cta-btn--secondary" href="${brand.shopeeUrl}" target="_blank" rel="noopener noreferrer">
        ${ICONS.external}
        <span>Kunjungi Toko Shopee</span>
      </a>
    `;
  }

  orderModalActions.innerHTML = html;
}

function openBlindBox() {
  if (stage.dataset.state === 'opened') return;
  sfx.tearOpen();

  // Wait briefly so the rip reveal registers before spilling collectibles
  window.setTimeout(() => {
    stage.dataset.state = 'opened';
    collectiblesLayer.setAttribute('aria-hidden', 'false');

    // Clear stagger delay after entrance settles so hover/active feels instant
    window.setTimeout(() => {
      collectiblesGrid.querySelectorAll('.collectible-card').forEach((card) => {
        card.classList.add('is-settled');
      });
    }, 520);
  }, 190);
}

function repackBlindBox() {
  sfx.tap(360);
  stage.dataset.state = 'sealed';
  collectiblesLayer.setAttribute('aria-hidden', 'true');
  collectiblesGrid.querySelectorAll('.collectible-card').forEach((card) => {
    card.classList.remove('is-settled');
  });
  if (tearController) {
    tearController.reset();
  }
  tearStrip.focus();
}

function openItemModal(item, triggerEl) {
  lastFocusedEl = triggerEl || document.activeElement;
  const { brand } = studioData;

  modalPanelArt.style.setProperty('--modal-tint', TINT_MAP[item.accent] || TINT_MAP.cobalt);
  modalSerialText.textContent = item.seriesTotal
    ? `NO. ${item.number} / ${item.seriesTotal}`
    : `${item.number}`;

  modalStatusPill.textContent = item.statusLabel;
  modalStatusPill.className = `status-pill ${
    item.status === 'live'
      ? 'status-pill--live'
      : item.status === 'creator'
        ? 'status-pill--creator'
        : 'status-pill--soon'
  }`;

  modalArtFrame.innerHTML = COLLECTIBLE_ART[item.art] || COLLECTIBLE_ART.cake;
  modalCategory.textContent = item.category;
  modalTitle.textContent = item.title;
  modalHook.textContent = item.hook;
  modalPrice.textContent = item.priceLabel;

  modalFeatures.innerHTML = (item.features || [])
    .map(
      (feat) => `
      <li>
        <span class="check-ic" aria-hidden="true">${ICONS.check}</span>
        <span>${feat}</span>
      </li>`
    )
    .join('');

  const waHref = buildWhatsAppUrl(brand.whatsappNumber, item.orderMessage || brand.whatsappDefaultMessage);
  const buttons = [];

  if (item.demoUrl) {
    buttons.push(`
      <a class="cta-btn cta-btn--primary" href="${item.demoUrl}">
        ${ICONS.external}
        <span>${item.status === 'live' ? 'Coba Live Demo' : 'Lihat Demo Ultah'}</span>
      </a>
    `);
  }

  buttons.push(`
    <a class="cta-btn ${item.demoUrl ? 'cta-btn--secondary' : 'cta-btn--primary'}" href="${waHref}" target="_blank" rel="noopener noreferrer">
      ${ICONS.whatsapp}
      <span>${item.status === 'soon' ? 'Booking via WA' : 'Pesan via WA'}</span>
    </a>
  `);

  if (brand.shopeeUrl) {
    buttons.push(`
      <a class="cta-btn cta-btn--secondary" href="${brand.shopeeUrl}" target="_blank" rel="noopener noreferrer">
        ${ICONS.external}
        <span>Checkout di Shopee</span>
      </a>
    `);
  }

  modalActions.innerHTML = buttons.join('');

  itemModalBackdrop.classList.add('is-open');
  itemModalBackdrop.setAttribute('aria-hidden', 'false');
  itemModalClose.focus();
}

function closeAllModals(playSound = true) {
  const anyOpen =
    itemModalBackdrop.classList.contains('is-open') ||
    orderModalBackdrop.classList.contains('is-open');
  if (!anyOpen) return;

  if (playSound) sfx.tap(340);
  itemModalBackdrop.classList.remove('is-open');
  itemModalBackdrop.setAttribute('aria-hidden', 'true');
  orderModalBackdrop.classList.remove('is-open');
  orderModalBackdrop.setAttribute('aria-hidden', 'true');

  if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
    lastFocusedEl.focus();
  }
}

function openOrderModal() {
  lastFocusedEl = orderStampBtn;
  sfx.paperFlip();
  orderModalBackdrop.classList.add('is-open');
  orderModalBackdrop.setAttribute('aria-hidden', 'false');
  orderModalClose.focus();
}

// Event Listeners
repackBtn.addEventListener('click', repackBlindBox);

lampBtn.addEventListener('click', () => {
  const nextNight = stage.dataset.theme !== 'night';
  stage.dataset.theme = nextNight ? 'night' : 'day';
  lampBtn.setAttribute('aria-pressed', String(nextNight));
  sfx.lampSwitch(nextNight);
});

orderStampBtn.addEventListener('click', openOrderModal);

soundBtn.addEventListener('click', () => {
  const nextEnabled = !sfx.isEnabled();
  sfx.setEnabled(nextEnabled);
  soundBtn.setAttribute('aria-pressed', String(nextEnabled));
  soundIcon.innerHTML = nextEnabled ? ICONS.soundOn : ICONS.soundOff;
  soundLabel.textContent = nextEnabled ? 'Suara' : 'Mati';
  if (nextEnabled) sfx.tap(520);
});

itemModalClose.addEventListener('click', () => closeAllModals(true));
orderModalClose.addEventListener('click', () => closeAllModals(true));

itemModalBackdrop.addEventListener('click', (e) => {
  if (e.target === itemModalBackdrop) closeAllModals(true);
});

orderModalBackdrop.addEventListener('click', (e) => {
  if (e.target === orderModalBackdrop) closeAllModals(true);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeAllModals(true);
  }
});

// Initialize Gesture & Fetch Studio Data
async function init() {
  tearController = attachTearGesture({
    handleEl: tearStrip,
    trackEl: tearTrack,
    stripEl: tearStrip,
    linerEl: tearLiner,
    onTick: (progress) => sfx.tearTick(progress),
    onComplete: () => openBlindBox(),
  });

  try {
    const res = await fetch('./data/studio.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    renderStudio(data);
  } catch (err) {
    console.error('Gagal memuat data/studio.json:', err);
  }
}

init();
