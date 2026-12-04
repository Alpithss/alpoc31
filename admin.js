const PASS_KEY = 'spaAdminOk';
const DEFAULT_PASS = 'admin123';

const passInput = document.getElementById('passInput');

document.getElementById('loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (passInput.value === DEFAULT_PASS) {
    localStorage.setItem(PASS_KEY, '1');
    openPanel();
  } else {
    alert('Hatalı şifre.');
  }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.removeItem(PASS_KEY);
  location.reload();
});

if (localStorage.getItem(PASS_KEY)) openPanel();

function openPanel() {
  document.getElementById('loginView').hidden = true;
  document.getElementById('panelView').hidden = false;
  renderAdminGallery();
  renderAdminCampaigns();
  fillSettings();
}

document.querySelectorAll('.tab').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.admin-panel').forEach((p) => (p.hidden = true));
    document.getElementById('tab-' + btn.dataset.tab).hidden = false;
  });
});

/* Galeri */
let pendingDataUrl = null;

document.getElementById('galleryFile').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    pendingDataUrl = reader.result;
    document.getElementById('galleryUrl').value = '';
  };
  reader.readAsDataURL(file);
});

document.getElementById('galleryForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const src = pendingDataUrl || document.getElementById('galleryUrl').value.trim();
  const alt = document.getElementById('galleryAlt').value.trim();
  if (!src) {
    alert('Bir dosya seçin veya bir URL girin.');
    return;
  }
  const items = getGallery();
  items.push({ src, alt });
  save(STORE_KEYS.gallery, items);
  pendingDataUrl = null;
  document.getElementById('galleryFile').value = '';
  document.getElementById('galleryUrl').value = '';
  document.getElementById('galleryAlt').value = '';
  renderAdminGallery();
});

function renderAdminGallery() {
  const list = document.getElementById('galleryList');
  const items = getGallery();
  list.innerHTML = items.length
    ? items
        .map(
          (it, i) => `
      <div class="admin-list-item">
        ${it.src ? `<img src="${it.src}" alt="" />` : `<div class="thumb">${it.emoji || '🖼️'}</div>`}
        <div class="meta">
          <strong>${it.alt || 'Görsel'}</strong>
          ${it.src.startsWith('data:') ? '<span>Yüklenen dosya</span>' : `<span>${it.src || '—'}</span>`}
        </div>
        <button class="btn btn-danger" data-del="${i}">Sil</button>
      </div>`
        )
        .join('')
    : '<p class="empty">Henüz görsel yok.</p>';

  list.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const items = getGallery();
      items.splice(Number(btn.dataset.del), 1);
      save(STORE_KEYS.gallery, items);
      renderAdminGallery();
    });
  });
}

/* Kampanyalar */
document.getElementById('campaignForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const items = getCampaigns();
  items.push({
    title: document.getElementById('campaignTitle').value.trim(),
    text: document.getElementById('campaignText').value.trim(),
  });
  save(STORE_KEYS.campaigns, items);
  document.getElementById('campaignTitle').value = '';
  document.getElementById('campaignText').value = '';
  renderAdminCampaigns();
});

function renderAdminCampaigns() {
  const list = document.getElementById('campaignList');
  const items = getCampaigns();
  list.innerHTML = items.length
    ? items
        .map(
          (c, i) => `
      <div class="admin-list-item">
        <div class="meta">
          <strong>${c.title}</strong>
          <span>${c.text}</span>
        </div>
        <button class="btn btn-danger" data-del="${i}">Sil</button>
      </div>`
        )
        .join('')
    : '<p class="empty">Henüz kampanya yok.</p>';

  list.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const items = getCampaigns();
      items.splice(Number(btn.dataset.del), 1);
      save(STORE_KEYS.campaigns, items);
      renderAdminCampaigns();
    });
  });
}

/* Ayarlar */
function fillSettings() {
  const s = getSettings();
  document.getElementById('setWhatsapp').value = s.whatsapp;
  document.getElementById('setPhone').value = s.phone;
  document.getElementById('setAddress').value = s.address;
}

document.getElementById('settingsForm').addEventListener('submit', (e) => {
  e.preventDefault();
  save(STORE_KEYS.settings, {
    whatsapp: document.getElementById('setWhatsapp').value.trim(),
    phone: document.getElementById('setPhone').value.trim(),
    address: document.getElementById('setAddress').value.trim(),
  });
  alert('Ayarlar kaydedildi.');
});
