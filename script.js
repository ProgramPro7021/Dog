// Edit the list below to change the photos and their sizes.
// size: 'normal', 'wide', 'tall', or 'feature' (large in both directions).
// Images are illustrative samples hosted on Unsplash; replace URLs with your own photos.
const photos = [
  { title: 'Forest companion', id: 'photo-1558788353-f76d92427f16', size: 'feature' },
  { title: 'Golden hour', id: 'photo-1517849845537-4d257902454a', size: 'normal' },
  { title: 'Woodland explorer', id: 'photo-1543466835-00a7907e9de1', size: 'tall' },
  { title: 'Quiet moments', id: 'photo-1587300003388-59208cc962cb', size: 'normal' },
  { title: 'Into the wild', id: 'photo-1552053831-71594a27632d', size: 'wide' },
  { title: 'Faithful friend', id: 'photo-1583511655857-d19b40a7a54e', size: 'normal' },
  { title: 'Little adventurer', id: 'photo-1537151625747-768eb6cf92b2', size: 'tall' },
  { title: 'Morning light', id: 'photo-1588943211346-0908a1fb0b01', size: 'wide' },
  { title: 'The gentle soul', id: 'photo-1518717758536-85ae29035b6d', size: 'normal' },
  { title: 'Forest wanderer', id: 'photo-1561037404-61cd46aa615b', size: 'feature' },
  { title: 'The curious one', id: 'photo-1596492784531-6e6eb5ea9993', size: 'normal' },
  { title: 'Best friends', id: 'photo-1548199973-03cce0bbc87b', size: 'wide' },
  { title: 'Autumn walk', id: 'photo-1477884213360-7e9d7dcc1e48', size: 'tall' },
  { title: 'A little sunshine', id: 'photo-1507146426996-ef05306b995a', size: 'normal' },
  { title: 'Adventure awaits', id: 'photo-1516734212186-a967f81ad0d7', size: 'wide' },
  { title: 'Paws and peace', id: 'photo-1583337130417-3346a1be7dee', size: 'normal' },
  { title: 'The watchful eye', id: 'photo-1576200419199-391ae4be7a41', size: 'feature' },
  { title: 'Under the trees', id: 'photo-1558788353-f76d92427f16', size: 'normal' },
  { title: 'Soft light', id: 'photo-1530281700549-e82e7bf110d6', size: 'tall' },
  { title: 'Always exploring', id: 'photo-1587300003388-59208cc962cb', size: 'wide' }
];
const gallery = document.querySelector('.gallery');
const lightbox = document.getElementById('lightbox');
const largeImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('.lightbox-caption');
const closeButton = lightbox.querySelector('.lightbox-close');
let lastFocused = null;
photos.forEach(({ title, id, size }, index) => {
  const tile = document.createElement('button');
  tile.type = 'button';
  tile.className = `photo ${size}`;
  tile.setAttribute('aria-label', `View ${title} photograph`);
  const img = document.createElement('img');
  img.src = `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=82`;
  img.alt = title;
  img.loading = index < 5 ? 'eager' : 'lazy';
  img.onerror = () => tile.classList.add('missing');
  const label = document.createElement('span');
  label.className = 'label';
  label.textContent = title;
  const fallback = document.createElement('span');
  fallback.className = 'fallback';
  fallback.textContent = 'YOUR PHOTO HERE';
  tile.append(img, fallback, label);
  tile.addEventListener('click', () => {
    if (tile.classList.contains('missing')) return;
    lastFocused = tile;
    largeImage.src = img.src.replace('w=1000', 'w=1800');
    largeImage.alt = title;
    lightboxCaption.textContent = title;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeButton.focus();
  });
  gallery.append(tile);
});
function closeLightbox() { lightbox.hidden = true; document.body.style.overflow = ''; largeImage.removeAttribute('src'); lastFocused?.focus(); }
closeButton.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lightbox.hidden) closeLightbox(); });
document.getElementById('year').textContent = new Date().getFullYear();
