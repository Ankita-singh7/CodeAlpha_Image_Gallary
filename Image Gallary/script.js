
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');
filterButtons.forEach(btn => {
  btn.addEventListener('click', function() {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    galleryItems.forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const caption = document.getElementById('caption');
const closeBtn = document.querySelector('.lightbox .close');
const prevBtn = document.querySelector('.lightbox .prev');
const nextBtn = document.querySelector('.lightbox .next');
let currentIdx = 0;

const visibleGalleryItems = () => 
  Array.from(document.querySelectorAll('.gallery-item'))
    .filter(item => item.style.display !== 'none');

gallery.addEventListener('click', function(e) {
  let target = e.target;
  if (target.tagName === 'IMG') {
    const items = visibleGalleryItems();
    currentIdx = items.findIndex(i => i.contains(target));
    openLightbox(items, currentIdx);
  }
});

function openLightbox(items, idx) {
  const img = items[idx].querySelector('img');
  lightbox.classList.add('active');
  lightboxImg.src = img.src;
  caption.textContent = img.alt;
  currentIdx = idx;
}

function closeLightbox() {
  lightbox.classList.remove('active');
  lightboxImg.src = '';
  caption.textContent = '';
}

function navigateLightbox(dir) {
  const items = visibleGalleryItems();
  currentIdx = (currentIdx + dir + items.length) % items.length;
  openLightbox(items, currentIdx);
}

closeBtn.onclick = closeLightbox;
prevBtn.onclick = () => navigateLightbox(-1);
nextBtn.onclick = () => navigateLightbox(1);

lightbox.onclick = function(e) {
  if (e.target === lightbox) closeLightbox();
};

document.addEventListener('keydown', function(e) {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navigateLightbox(-1);
  if (e.key === 'ArrowRight') navigateLightbox(1);
});
