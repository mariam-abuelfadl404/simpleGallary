     const images = [
            { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600', category: 'nature', title: 'Mountain Vista' },
            { src: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=600', category: 'abstract', title: 'Abstract Waves' },
            { src: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=600', category: 'abstract', title: 'Gradient Flow' },
            { src: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600', category: 'architecture', title: 'Modern Window' },
            { src: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=600', category: 'art', title: 'Minimal Space' },
            { src: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600', category: 'abstract', title: 'Dark Texture' },
            { src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600', category: 'nature', title: 'Misty Forest' },
            { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600', category: 'misc', title: 'Chess Board' }
        ];

        const gallery = document.getElementById('gallery');
        const lightbox = document.getElementById('lightbox');
        const lightboxImg = document.getElementById('lightboxImg');
        const closeBtn = document.getElementById('closeBtn');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const tabs = document.querySelectorAll('.tab');

        let currentImageIndex = 0;
        let currentCategory = 'all';

        function renderGallery(category = 'all') {
            gallery.innerHTML = '';
            const filteredImages = category === 'all' 
                ? images 
                : images.filter(img => img.category === category);

            filteredImages.forEach((image, index) => {
                const item = document.createElement('div');
                item.className = 'gallery-item';
                item.innerHTML = `
                    <img src="${image.src}" alt="${image.title}">
                    <div class="overlay">
                        <div class="overlay-text">${image.title}</div>
                    </div>
                `;
                item.addEventListener('click', () => openLightbox(images.indexOf(image)));
                gallery.appendChild(item);
            });
        }

        function openLightbox(index) {
            currentImageIndex = index;
            lightboxImg.src = images[index].src;
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        function showNext() {
            currentImageIndex = (currentImageIndex + 1) % images.length;
            lightboxImg.src = images[currentImageIndex].src;
        }

        function showPrev() {
            currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
            lightboxImg.src = images[currentImageIndex].src;
        }

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                currentCategory = tab.dataset.category;
                renderGallery(currentCategory);
            });
        });

        closeBtn.addEventListener('click', closeLightbox);
        nextBtn.addEventListener('click', showNext);
        prevBtn.addEventListener('click', showPrev);

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showNext();
            if (e.key === 'ArrowLeft') showPrev();
        });

        renderGallery();