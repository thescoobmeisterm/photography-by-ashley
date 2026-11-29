// Album Module - Handles masonry grid, lightbox, and image loading

// Album data - Replace with actual images
const albumData = {
  'powell-wedding': {
    title: 'Powell Wedding',
    images: [
      // Add your image paths here
      // { src: '/images/powell-wedding/1.jpg', alt: 'Getting ready', orientation: 'portrait' },
      // { src: '/images/powell-wedding/2.jpg', alt: 'Ceremony', orientation: 'landscape' },
      // { src: '/images/powell-wedding/3.jpg', alt: 'First kiss', orientation: 'portrait' },
      // { src: '/images/powell-wedding/4.jpg', alt: 'Reception', orientation: 'landscape' },
    ]
  },
  'portraits': {
    title: 'Portraits',
    images: [
      // Add your image paths here
      // { src: '/images/portraits/1.jpg', alt: 'Portrait session', orientation: 'portrait' },
      // { src: '/images/portraits/2.jpg', alt: 'Family portrait', orientation: 'landscape' },
    ]
  }
};

// Placeholder images for development (using placeholder services)
const placeholderImages = {
  'powell-wedding': Array.from({ length: 12 }, (_, i) => ({
    src: `https://picsum.photos/seed/powell-${i + 1}/800/1000`,
    alt: `Powell Wedding - Photo ${i + 1}`,
    orientation: i % 3 === 0 ? 'landscape' : 'portrait'
  })),
  'portraits': Array.from({ length: 10 }, (_, i) => ({
    src: `https://picsum.photos/seed/portrait-${i + 1}/800/1000`,
    alt: `Portrait Session - Photo ${i + 1}`,
    orientation: i % 4 === 0 ? 'landscape' : 'portrait'
  }))
};

export function initAlbum(albumId) {
  const album = albumData[albumId] || { images: [] };
  const placeholders = placeholderImages[albumId] || [];

  // Use actual images if available, otherwise use placeholders
  const images = album.images.length > 0 ? album.images : placeholders;

  const grid = document.getElementById('masonry-grid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxClose = lightbox.querySelector('.lightbox-close');
  const lightboxPrev = lightbox.querySelector('.lightbox-prev');
  const lightboxNext = lightbox.querySelector('.lightbox-next');

  let currentIndex = 0;
  let loadedImages = [];

  // Render grid
  function renderGrid() {
    grid.innerHTML = '';

    images.forEach((image, index) => {
      const item = document.createElement('div');
      item.className = `masonry-item ${image.orientation} loading`;
      item.dataset.index = index;
      item.setAttribute('role', 'listitem');
      item.setAttribute('tabindex', '0');
      item.setAttribute('aria-label', `View ${image.alt}`);

      const img = document.createElement('img');
      img.className = 'masonry-img';
      img.src = image.src;
      img.alt = image.alt;
      img.loading = 'lazy';
      img.dataset.index = index;

      img.addEventListener('load', () => {
        item.classList.remove('loading');
      });

      img.addEventListener('error', () => {
        item.classList.remove('loading');
        // Fallback to a colored placeholder
        item.style.background = `hsl(${(index * 137) % 360}, 30%, 85%)`;
        img.style.display = 'none';
      });

      const caption = document.createElement('div');
      caption.className = 'masonry-caption';
      caption.textContent = image.alt;

      item.appendChild(img);
      item.appendChild(caption);
      grid.appendChild(item);

      // Click to open lightbox
      item.addEventListener('click', () => openLightbox(index));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(index);
        }
      });
    });

    loadedImages = images;
  }

  // Lightbox functions
  function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';

    // Focus trap
    lightboxClose.focus();

    // Keyboard navigation
    document.addEventListener('keydown', handleKeydown);
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    document.removeEventListener('keydown', handleKeydown);
  }

  function updateLightbox() {
    const image = loadedImages[currentIndex];
    if (!image) return;

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = image.alt;
    lightboxCounter.textContent = `${currentIndex + 1} / ${loadedImages.length}`;
  }

  function navigate(direction) {
    currentIndex = (currentIndex + direction + loadedImages.length) % loadedImages.length;
    updateLightbox();
  }

  function handleKeydown(e) {
    switch (e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowLeft':
        navigate(-1);
        break;
      case 'ArrowRight':
        navigate(1);
        break;
      case 'Tab':
        // Simple focus trap
        const focusableElements = lightbox.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
        break;
    }
  }

  // Event listeners
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => navigate(-1));
  lightboxNext.addEventListener('click', () => navigate(1));

  // Close on background click
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Touch swipe support
  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 50) {
      navigate(diff > 0 ? 1 : -1);
    }
  }, { passive: true });

  // Initialize
  renderGrid();
}

// Export for use in album pages
export default { initAlbum };