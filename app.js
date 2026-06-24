// Portfolio Data
const EVENTS = [
    {
        id: "tutor-iqra",
        title: "Tutor Iqra'",
        tagline: "Layanan Pendidikan Keliling Gratis",
        location: "Daerah Binaan CT ARSA",
        date: "2022 - 2024",
        year: 2024,
        category: "Sosial",
        description: "Saya bertugas sebagai tutor sekaligus dokumentator dalam program Layanan Mobil Iqra' yang dikelola oleh Literasi CT Arsa Foundation. Program ini secara rutin berkeliling ke berbagai daerah binaan untuk memberikan layanan pendidikan gratis bagi anak-anak TK dan SD di sekitarnya.",
        photoCount: 24,
        cover: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&h=650&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=700&h=500&q=80",
            "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=700&h=900&q=80",
            "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=700&h=500&q=80",
            "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&h=900&q=80"
        ]
    },
    {
        id: "hsn-2024",
        title: "HSN 2024",
        tagline: "Santri Sahabat Bumi",
        location: "Sukoharjo, Jawa Tengah",
        date: "Oktober 2024",
        year: 2024,
        category: "Sosial",
        description: "Saya bertugas sebagai dokumentator dalam kegiatan Hari Santri Nasional bertema 'Santri Sahabat Bumi.' Acara ini merupakan hasil kolaborasi antara Iqra' CT Arsa Foundation dan Kebun Airnav Indonesia, yang diselenggarakan di SMAU CT Arsa Foundation Sukoharjo.",
        photoCount: 18,
        cover: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=900&h=650&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=700&h=500&q=80",
            "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=700&h=900&q=80",
            "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=700&h=500&q=80"
        ]
    },
    {
        id: "ldak-2024",
        title: "LDAK 2024",
        tagline: "Melatih Jiwa Pemimpin Muda",
        location: "SMAU CT Arsa Sukoharjo",
        date: "November 2024",
        year: 2024,
        category: "Sosial",
        description: "Saya berperan sebagai dokumentator dalam kegiatan Latihan Dasar Kepemimpinan (LDK) 2024 yang diselenggarakan di lingkungan SMA Unggulan CT Arsa Foundation. Kegiatan ini bertujuan untuk melatih jiwa kepemimpinan, tanggung jawab, dan kedisiplinan para peserta didik melalui berbagai aktivitas edukatif.",
        photoCount: 32,
        cover: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=900&h=650&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=700&h=500&q=80",
            "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=700&h=900&q=80",
            "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=700&h=500&q=80",
            "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=700&h=900&q=80"
        ]
    },
    {
        id: "gebrag",
        title: "GEBRAG",
        tagline: "Gerakan Berbagi Ramadhan",
        location: "Sukoharjo, Jawa Tengah",
        date: "Maret 2024",
        year: 2024,
        category: "Sosial",
        description: "Saya bertugas sebagai dokumentator dalam kegiatan GEBRAG (Gerakan Berbagi) Ramadhan 1445 H yang diselenggarakan oleh CT Arsa Foundation. Program ini bertujuan untuk menumbuhkan kepedulian sosial dan semangat berbagi di bulan suci Ramadhan melalui kegiatan donasi dan distribusi bantuan kepada masyarakat sekitar.",
        photoCount: 15,
        cover: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&h=650&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=700&h=500&q=80",
            "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=700&h=900&q=80",
            "https://images.unsplash.com/photo-1469571486117-785b96013b2a?auto=format&fit=crop&w=700&h=500&q=80",
            "https://images.unsplash.com/photo-1532629345422-7515f3d16bb6?auto=format&fit=crop&w=700&h=900&q=80"
        ]
    },
    {
        id: "pkm-uns",
        title: "PKM UNS",
        tagline: "Pendampingan UMKM Kayu Boyolali",
        location: "Boyolali, Jawa Tengah",
        date: "Juli 2024",
        year: 2024,
        category: "Sosial",
        description: "Saya terlibat sebagai dokumentator dalam kegiatan Pengabdian kepada Masyarakat yang diselenggarakan oleh Program Studi Matematika FMIPA Universitas Sebelas Maret (UNS). Kegiatan ini berfokus pada pendampingan dan pengembangan kapasitas UMKM pengrajin kayu di Boyolali, khususnya dalam aspek manajemen, efisiensi produksi, dan pemasaran digital.",
        photoCount: 20,
        cover: "https://images.unsplash.com/photo-1534224039826-c7a0dea0e66a?auto=format&fit=crop&w=900&h=650&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1534224039826-c7a0dea0e66a?auto=format&fit=crop&w=700&h=500&q=80",
            "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&h=900&q=80",
            "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=700&h=500&q=80",
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=700&h=900&q=80"
        ]
    },
    {
        id: "yearbook",
        title: "Yearbook",
        tagline: "Mengabadikan Kenangan & Identitas Angkatan",
        location: "SMAU CT Arsa Sukoharjo",
        date: "2023 - 2024",
        year: 2024,
        category: "Kreatif",
        description: "Saya berperan sebagai fotografer sekaligus editor dalam proyek Yearbook (Buku Angkatan) siswa SMA Unggulan CT Arsa Foundation. Proyek ini bertujuan untuk mendokumentasikan kenangan dan identitas angkatan melalui sesi foto tematik dan desain visual yang menarik. Saya bertanggung jawab atas pengambilan gambar, penyusunan konsep visual, serta proses penyuntingan foto agar hasil akhir mencerminkan karakter dan kebersamaan seluruh siswa.",
        photoCount: 120,
        cover: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&h=650&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=700&h=500&q=80",
            "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=700&h=900&q=80",
            "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&h=500&q=80",
            "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?auto=format&fit=crop&w=700&h=900&q=80"
        ]
    },
    {
        id: "pria-panggilan",
        title: "Pria Panggilan",
        tagline: "Fleksibilitas Tanpa Batas",
        location: "Sukoharjo & Surakarta",
        date: "Terus Menerus",
        year: 2025,
        category: "Kreatif",
        description: "Julukan 'Pria Panggilan' muncul karena saya sering diminta membantu berbagai jenis pekerjaan — dari dokumentasi acara, pengeditan video, pembuatan teaser promosi, hingga proyek kreatif sekolah. Saya menikmati setiap tantangan baru karena bagi saya, setiap panggilan adalah kesempatan untuk belajar hal baru dan memberi hasil terbaik, apa pun bidangnya. Julukan itu bukan sekadar candaan, tapi juga cerminan fleksibilitas dan rasa tanggung jawab saya.",
        photoCount: 12,
        cover: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&h=650&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&h=500&q=80",
            "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=700&h=900&q=80",
            "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=700&h=500&q=80"
        ]
    },
    {
        id: "plesiranku",
        title: "Plesiranku",
        tagline: "Momen Berharga Perjalanan Personal",
        location: "Jogja & Jawa Tengah",
        date: "2023 - 2026",
        year: 2026,
        category: "Street & Travel",
        description: "Saya menjadikan plesiran sebagai salah satu cara untuk menemukan inspirasi di luar rutinitas. Sebagai penghuni asrama, kesempatan untuk bepergian memang terbatas, namun setiap perjalanan menjadi momen berharga yang selalu saya abadikan melalui foto dan video. Dari setiap langkah kecil, saya belajar bahwa dokumentasi bukan sekadar menangkap gambar, tetapi juga menyimpan cerita dan perasaan di baliknya.",
        photoCount: 45,
        cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&h=650&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=700&h=500&q=80",
            "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=700&h=900&q=80",
            "https://images.unsplash.com/photo-1513829096990-b4d3fb778b09?auto=format&fit=crop&w=700&h=500&q=80",
            "https://images.unsplash.com/photo-1501854140801-50d01698950b?auto=format&fit=crop&w=700&h=900&q=80"
        ]
    },
    {
        id: "video-works",
        title: "Video & Vlog Works",
        tagline: "Cinematic Teaser & Travel Vlogs",
        location: "Sukoharjo & Surakarta",
        date: "2024 - 2025",
        year: 2025,
        category: "Video",
        description: "Selain fotografi diam, saya mendokumentasikan momen dalam gambar bergerak. Mulai dari penyusunan konsep, shooting, hingga editing video. Karya saya mencakup Video Ramadhan 1445 H, Teaser Promosi PPDB 2025, Vlog Kehati Sukoharjo, serta Vlog Jambore Pemuda.",
        photoCount: 4,
        cover: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=900&h=650&q=80",
        gallery: [
            "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=700&h=500&q=80", // ramadhan cover
            "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=700&h=900&q=80", // school cover
            "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=700&h=500&q=80", // camp cover
            "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=700&h=900&q=80"  // kehati cover
        ]
    }
];

const CATEGORIES = ["Semua", "Sosial", "Kreatif", "Street & Travel", "Video"];

// App Logic
const app = {
    activeCategory: "Semua",
    selectedEvent: null,
    lightboxSrc: null,

    init() {
        this.renderCategories();
        this.renderProjectsGrid();
        this.bindEvents();
    },

    bindEvents() {
        // Navigation scroll-into-view
        document.querySelectorAll('.nav-link').forEach(btn => {
            btn.addEventListener('click', () => {
                const targetId = btn.getAttribute('data-target');
                document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
                
                // Toggle active menu styling
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                btn.classList.add('active');

                // Close mobile menu if active
                const navMenu = document.getElementById('nav-menu');
                const menuToggle = document.getElementById('menu-toggle');
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });

        // Mobile Menu Toggle
        const menuToggle = document.getElementById('menu-toggle');
        const navMenu = document.getElementById('nav-menu');
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Scroll down button
        document.getElementById('scroll-down-btn')?.addEventListener('click', () => {
            document.getElementById('karya')?.scrollIntoView({ behavior: 'smooth' });
        });

        // Contact action button in About Section
        document.getElementById('contact-action-btn')?.addEventListener('click', () => {
            document.getElementById('kontak')?.scrollIntoView({ behavior: 'smooth' });
        });

        // Navbar scrolled border transition
        window.addEventListener('scroll', () => {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 40) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }, { passive: true });

        // Lightbox Close Click
        const lightbox = document.getElementById('lightbox');
        const lightboxClose = document.getElementById('lightbox-close');
        
        lightboxClose.addEventListener('click', () => this.closeLightbox());
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
                this.closeLightbox();
            }
        });

        // Escape Key bindings
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (lightbox.getAttribute('aria-hidden') === 'false') {
                    this.closeLightbox();
                } else if (document.getElementById('project-modal').getAttribute('aria-hidden') === 'false') {
                    this.closeModal();
                }
            }
        });
    },

    renderCategories() {
        const filterContainer = document.getElementById('categories-filter');
        if (!filterContainer) return;

        filterContainer.innerHTML = CATEGORIES.map(cat => `
            <button class="filter-btn ${this.activeCategory === cat ? 'active' : ''}" data-cat="${cat}">
                ${cat}
            </button>
        `).join('');

        // Bind filter clicks
        filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.activeCategory = btn.getAttribute('data-cat');
                
                // Update button styles
                filterContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Re-render grid
                this.renderProjectsGrid();
            });
        });
    },

    renderProjectsGrid() {
        const grid = document.getElementById('projects-grid');
        if (!grid) return;

        const filtered = this.activeCategory === "Semua" 
            ? EVENTS 
            : EVENTS.filter(e => e.category === this.activeCategory);

        grid.innerHTML = filtered.map(event => `
            <div class="event-card" data-id="${event.id}">
                <div class="card-media">
                    <img src="${event.cover}" alt="${event.title}" loading="lazy">
                    <div class="card-overlay"></div>
                    <span class="card-tag">${event.category}</span>
                    <div class="card-arrow-btn">
                        <i class="fas fa-arrow-up-right"></i>
                    </div>
                </div>
                <div class="card-details">
                    <div class="card-title-row">
                        <h3>${event.title}</h3>
                        <span class="card-year">${event.year}</span>
                    </div>
                    <p class="card-tagline">${event.tagline}</p>
                    <div class="card-meta">
                        <span><i class="fas fa-map-pin"></i> ${event.location}</span>
                        <span><i class="fas fa-camera"></i> ${event.photoCount} foto</span>
                    </div>
                </div>
            </div>
        `).join('');

        // Bind clicks on cards
        grid.querySelectorAll('.event-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = card.getAttribute('data-id');
                const event = EVENTS.find(e => e.id === id);
                if (event) this.openModal(event);
            });
        });
    },

    openModal(event) {
        this.selectedEvent = event;
        const modal = document.getElementById('project-modal');
        
        // Build gallery elements (alternating aspect ratios slightly or dynamic masonry sizes)
        const galleryItems = event.gallery.map((src, index) => `
            <div class="modal-gallery-item ${index % 3 === 1 ? 'portrait' : 'landscape'}" data-src="${src}">
                <img src="${src}" alt="${event.title} - photo ${index + 1}" loading="lazy">
                <div class="item-zoom-overlay">
                    <i class="fas fa-expand"></i>
                </div>
            </div>
        `).join('');

        modal.innerHTML = `
            <!-- Modal Header -->
            <div class="modal-nav">
                <button class="modal-back-btn" id="modal-back-btn">
                    <i class="fas fa-arrow-left"></i>
                    <span>KEMBALI</span>
                </button>
                <span class="modal-nav-cat">${event.category}</span>
            </div>

            <!-- Modal Content Body -->
            <div class="modal-body-scroll">
                <div class="modal-container">
                    <!-- Title Header -->
                    <div class="modal-title-header">
                        <h1 class="modal-title-text">${event.title}</h1>
                        <p class="modal-tagline-text">${event.tagline}</p>
                        <div class="modal-meta-row">
                            <span><i class="fas fa-map-pin"></i> ${event.location}</span>
                            <span><i class="fas fa-calendar-alt"></i> ${event.date}</span>
                            <span><i class="fas fa-camera"></i> ${event.photoCount} foto dalam seri ini</span>
                        </div>
                    </div>

                    <!-- Cover + Description Section -->
                    <div class="modal-intro-section">
                        <div class="modal-cover-wrap" id="modal-cover-img" data-src="${event.cover}">
                            <img src="${event.cover}" alt="${event.title} cover">
                        </div>
                        <div class="modal-desc-wrap">
                            <p class="desc-label">TENTANG PROYEK</p>
                            <p class="desc-text">${event.description}</p>
                        </div>
                    </div>

                    <!-- Gallery Grid -->
                    <div class="modal-gallery-section">
                        <p class="gallery-label">PILIHAN FOTO</p>
                        <div class="modal-gallery-grid">
                            ${galleryItems}
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Bind back button
        modal.querySelector('#modal-back-btn').addEventListener('click', () => this.closeModal());
        
        // Bind gallery image clicks for Lightbox
        modal.querySelector('#modal-cover-img').addEventListener('click', (e) => {
            const src = e.currentTarget.getAttribute('data-src');
            this.openLightbox(src);
        });

        modal.querySelectorAll('.modal-gallery-item').forEach(item => {
            item.addEventListener('click', () => {
                const src = item.getAttribute('data-src');
                this.openLightbox(src);
            });
        });

        // Show Modal
        modal.setAttribute('aria-hidden', 'false');
        modal.classList.add('active');
        document.body.classList.add('modal-open');
    },

    closeModal() {
        const modal = document.getElementById('project-modal');
        modal.setAttribute('aria-hidden', 'true');
        modal.classList.remove('active');
        document.body.classList.remove('modal-open');
        this.selectedEvent = null;
    },

    openLightbox(src) {
        this.lightboxSrc = src;
        const lightbox = document.getElementById('lightbox');
        const img = document.getElementById('lightbox-img');
        
        // Convert to high res (if from unsplash)
        const highResSrc = src.replace(/w=\d+&h=\d+/, "w=1800&h=1200");
        img.src = highResSrc;

        lightbox.setAttribute('aria-hidden', 'false');
        lightbox.classList.add('active');
        document.body.classList.add('lightbox-open');
    },

    closeLightbox() {
        const lightbox = document.getElementById('lightbox');
        lightbox.setAttribute('aria-hidden', 'true');
        lightbox.classList.remove('active');
        document.body.classList.remove('lightbox-open');
        this.lightboxSrc = null;
    }
};

// Start
app.init();
