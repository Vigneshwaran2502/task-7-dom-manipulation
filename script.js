document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    const closeBtn = document.getElementById('closeModal');

    // Open Modal
    const openModal = (item) => {
        const img = item.querySelector('img');
        const src = img.getAttribute('src');
        const alt = img.getAttribute('alt');

        modalImage.src = src;
        modalImage.alt = alt;
        modalCaption.textContent = alt;

        modal.classList.add('open');
        modal.setAttribute('aria-hidden', 'false');
        
        // Prevent background scrolling
        document.body.style.overflow = 'hidden';

        // Focus management: move focus to close button
        closeBtn.focus();
    };

    // Close Modal
    const closeModal = () => {
        modal.classList.remove('open');
        modal.setAttribute('aria-hidden', 'true');
        
        // Restore background scrolling
        document.body.style.overflow = '';

        // Clear image src for performance (optional, stops loading if huge)
        setTimeout(() => {
            modalImage.src = '';
        }, 300); // Wait for transition
    };

    // Event Listeners for Gallery Items
    galleryItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default if it's an anchor
            openModal(item);
        });

        // Keyboard accessibility for grid items (Enter key)
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(item);
            }
        });
    });

    // Close Button Event
    closeBtn.addEventListener('click', closeModal);

    // Close on Click Outside Image
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Keyboard support (Escape key)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });
});
