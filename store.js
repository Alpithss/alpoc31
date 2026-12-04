const STORE_KEYS = {
  gallery: 'spaGallery',
  campaigns: 'spaCampaigns',
  settings: 'spaSettings',
};

const DEFAULT_SETTINGS = {
  whatsapp: '905000000000',
  phone: '+90 (242) 000 00 00',
  address: 'Konyaaltı Cad. Wellness Sok. No:12, Muratpaşa / Antalya',
};

const DEFAULT_GALLERY = [
  { src: '', alt: 'Masaj odası', emoji: '💆' },
  { src: '', alt: 'Türk hamamı', emoji: '🛁' },
  { src: '', alt: 'Sauna', emoji: '🔥' },
  { src: '', alt: 'Dinlenme alanı', emoji: '🌿' },
];

const DEFAULT_CAMPAIGNS = [
  { title: 'Hafta İçi Sabah İndirimi', text: 'Hafta içi 09:00–12:00 arası seanslarda %20 indirim.' },
  { title: 'Çift Paketi', text: 'İki kişilik VIP pakette ikinci kişiye %50 indirim.' },
];

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(fallback) ? parsed : { ...fallback, ...parsed };
  } catch {
    return fallback;
  }
}

function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

const getGallery = () => load(STORE_KEYS.gallery, DEFAULT_GALLERY);
const getCampaigns = () => load(STORE_KEYS.campaigns, DEFAULT_CAMPAIGNS);
const getSettings = () => load(STORE_KEYS.settings, DEFAULT_SETTINGS);

function waLink() {
  const num = String(getSettings().whatsapp).replace(/\D/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent('Merhaba, randevu hakkında bilgi almak istiyorum.')}`;
}

function applySettings() {
  const s = getSettings();
  document.querySelectorAll('[data-setting]').forEach((el) => {
    const key = el.dataset.setting;
    if (s[key]) el.textContent = s[key];
  });
  const wa = document.getElementById('waFloat');
  if (wa) wa.href = waLink();
}

function renderGallery() {
  const wrap = document.getElementById('gallery');
  if (!wrap) return;
  const items = getGallery();
  if (!items.length) {
    wrap.innerHTML = '<p class="empty">Henüz galeri görseli eklenmemiş.</p>';
    return;
  }
  wrap.innerHTML = items
    .map((it) =>
      it.src
        ? `<figure class="gallery-item"><img src="${it.src}" alt="${it.alt || 'Galeri görseli'}" loading="lazy" /><figcaption>${it.alt || ''}</figcaption></figure>`
        : `<figure class="gallery-item gallery-placeholder"><span>${it.emoji || '🖼️'}</span><figcaption>${it.alt || ''}</figcaption></figure>`
    )
    .join('');
}

function renderCampaigns() {
  const wrap = document.getElementById('campaigns');
  if (!wrap) return;
  const items = getCampaigns();
  if (!items.length) {
    wrap.innerHTML = '<p class="empty">Şu anda aktif kampanya yok.</p>';
    return;
  }
  wrap.innerHTML = items
    .map((c) => `<article class="campaign"><h3>🎁 ${c.title}</h3><p>${c.text}</p></article>`)
    .join('');
}

function initSite() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => nav.classList.remove('open'))
    );
  }

  const form = document.getElementById('bookingForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      console.log('Randevu talebi:', data);
      document.getElementById('formSuccess').hidden = false;
      form.reset();
    });
  }

  applySettings();
  renderGallery();
  renderCampaigns();
}
