// Mount Fuji Images Array
const mountFujiImages = [
    { id: 1, title: "Sunrise Fuji", src: "https://picsum.photos/400/300?random=1&blur=1", detailSrc: "https://picsum.photos/1200/800?random=1&blur=1", description: "Majestic sunrise over Mount Fuji with pink skies" },
    { id: 2, title: "Winter Fuji", src: "https://picsum.photos/400/300?random=2&blur=1", detailSrc: "https://picsum.photos/1200/800?random=2&blur=1", description: "Snow-covered peak in crisp winter morning" },
    { id: 3, title: "Lake Reflection", src: "https://picsum.photos/400/300?random=3&blur=1", detailSrc: "https://picsum.photos/1200/800?random=3&blur=1", description: "Perfect reflection in Lake Kawaguchi" },
    { id: 4, title: "Cherry Blossom Fuji", src: "https://picsum.photos/400/300?random=4&blur=1", detailSrc: "https://picsum.photos/1200/800?random=4&blur=1", description: "Spring sakura blossoms with Mount Fuji" },
    { id: 5, title: "Pagoda View", src: "https://picsum.photos/400/300?random=5&blur=1", detailSrc: "https://picsum.photos/1200/800?random=5&blur=1", description: "Chureito Pagoda with iconic Fuji view" },
    { id: 6, title: "Autumn Fuji", src: "https://picsum.photos/400/300?random=6&blur=1", detailSrc: "https://picsum.photos/1200/800?random=6&blur=1", description: "Vibrant fall colors surrounding the mountain" }
];

function createGallery() {
    const container = document.getElementById('gallery-container');
    container.innerHTML = '';
    
    mountFujiImages.forEach(image => {
        const col = document.createElement('div');
        col.className = 'col-lg-4 col-md-6';
        col.innerHTML = `
            <div class="gallery-item h-100">
                <img src="${image.src}" alt="${image.title}" class="img-fluid w-100 h-100" loading="lazy" 
                     onerror="this.src='https://via.placeholder.com/400x300/0d6efd/ffffff?text=Fuji'">
                <div class="gallery-overlay">
                    <div class="gallery-title">${image.title}</div>
                    <small class="opacity-90">${image.description}</small>
                </div>
            </div>
        `;
        
        // ✅ New tab + lightbox support
        const galleryItem = col.querySelector('.gallery-item');
        galleryItem.addEventListener('click', function(e) {
            if (e.button === 1 || e.ctrlKey || e.metaKey) {
                return; // Allow new tab (middle-click, Ctrl+click, Cmd+click)
            }
            e.preventDefault();
            e.stopPropagation();
            openDetailPage(image);
        });
        
        container.appendChild(col);
    });
}

function openDetailPage(image) {
    const modal = document.createElement('div');
    modal.id = 'image-modal';
    modal.className = 'position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3';
    modal.tabIndex = -1;
    modal.innerHTML = `
        <div class="modal-dialog modal-xl modal-dialog-centered">
            <div class="modal-content border-0">
                <div class="modal-header border-0 pb-2">
                    <h5 class="modal-title fs-4">${image.title}</h5>
                    <button type="button" class="btn-close btn-close-white" onclick="closeModal()"></button>
                </div>
                <div class="modal-body p-0">
                    <img src="${image.detailSrc}" alt="${image.title}" class="img-fluid" loading="lazy">
                    <div class="p-4 text-center">
                        <p class="mb-0 lead opacity-90">${image.description}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('image-modal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
}

function shuffleGallery() {
    mountFujiImages.sort(() => Math.random() - 0.5);
    createGallery();
}

// Global event listeners
document.addEventListener('click', (e) => {
    if (e.target.id === 'image-modal' || e.target.closest('#image-modal')) {
        closeModal();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    createGallery();
    
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(0,0,0,0.95)';
            navbar.style.backdropFilter = 'blur(20px)';
        } else {
            navbar.style.backgroundColor = '';
            navbar.style.backdropFilter = '';
        }
    });
});
