// TV Show Main Script
document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Modal / Lightbox functionality
    const modal = document.getElementById('mediaModal');
    const modalClose = document.querySelector('.modal-close');
    const modalBody = document.querySelector('.modal-body');

    window.openTrailerModal = function(title = 'Official Trailer') {
        if (!modal || !modalBody) return;
        modalBody.innerHTML = `
            <div class="video-container" style="padding: 2rem; text-align: center;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin-bottom: 1rem; color: var(--accent);">
                    <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
                <h3 style="font-family: var(--font-heading); font-size: 1.5rem; margin-bottom: 0.5rem; color: #fff;">${title}</h3>
                <p style="color: var(--text-muted); max-width: 500px; margin: 0 auto 1.5rem;">[Video Player Simulation - Embedded YouTube / Vimeo or HTML5 video placeholder]</p>
                <button class="btn btn-primary" onclick="closeModal()">Close Video</button>
            </div>
        `;
        modal.classList.add('active');
    };

    window.openImageModal = function(imgSrc, title) {
        if (!modal || !modalBody) return;
        modalBody.innerHTML = `
            <div style="background: #000; text-align: center;">
                <img src="${imgSrc}" alt="${title}" style="max-height: 80vh; margin: 0 auto; display: block; border-radius: 4px;">
                <div style="padding: 1rem; background: var(--bg-card); color: var(--text-main); font-weight: 600;">${title}</div>
            </div>
        `;
        modal.classList.add('active');
    };

    window.closeModal = function() {
        if (modal) {
            modal.classList.remove('active');
        }
    };

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Gallery Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Highlight active nav item
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href && (currentPath.endsWith(href) || (href !== '/' && currentPath.includes(href)))) {
            link.classList.add('active');
        }
    });
});
