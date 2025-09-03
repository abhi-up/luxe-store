// E-commerce Application State
class EcommerceApp {
    constructor() {
        this.products = [];
        this.cart = JSON.parse(localStorage.getItem('luxe-cart')) || [];
        this.wishlist = JSON.parse(localStorage.getItem('luxe-wishlist')) || [];
        this.filters = {
            category: 'all',
            priceMax: 5000,
            brands: ['luxe', 'premium', 'elite', 'royal'],
            colors: [],
            search: ''
        };
        this.sortBy = 'featured';
        this.viewMode = 'grid';
        
        this.initializeProducts();
        this.bindEvents();
        this.initializeHomePage();
        this.updateCartCount();
        this.updateWishlistCount();
    }

    initializeProducts() {
        this.products = [
            {
                id: 1,
                name: "Classic Monogram Handbag",
                brand: "LUXE",
                category: "bags",
                price: 2890,
                image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop",
                description: "Timeless elegance meets modern functionality in this exquisite monogram handbag.",
                colors: ["brown", "black"],
                rating: 4.8,
                reviews: 127,
                featured: true
            },
            {
                id: 2,
                name: "Diamond Eternity Watch",
                brand: "Premium",
                category: "watches",
                price: 4500,
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
                description: "Swiss-made precision timepiece with diamond accents and leather strap.",
                colors: ["gold", "silver"],
                rating: 4.9,
                reviews: 89,
                featured: true
            },
            {
                id: 3,
                name: "Signature Gold Necklace",
                brand: "Elite",
                category: "jewelry",
                price: 1850,
                image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
                description: "18k gold necklace with signature pendant, perfect for any occasion.",
                colors: ["gold"],
                rating: 4.7,
                reviews: 203,
                featured: false
            },
            {
                id: 4,
                name: "Leather Travel Wallet",
                brand: "Royal",
                category: "accessories",
                price: 450,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
                description: "Premium leather travel wallet with RFID protection and multiple compartments.",
                colors: ["black", "brown"],
                rating: 4.6,
                reviews: 156,
                featured: false
            },
            {
                id: 5,
                name: "Evening Clutch Purse",
                brand: "LUXE",
                category: "bags",
                price: 890,
                image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&h=400&fit=crop",
                description: "Elegant evening clutch with crystal embellishments and satin finish.",
                colors: ["black", "gold", "silver"],
                rating: 4.5,
                reviews: 78,
                featured: true
            },
            {
                id: 6,
                name: "Rose Gold Bracelet Watch",
                brand: "Premium",
                category: "watches",
                price: 3200,
                image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=400&h=400&fit=crop",
                description: "Sophisticated rose gold bracelet watch with mother-of-pearl dial.",
                colors: ["gold"],
                rating: 4.8,
                reviews: 92,
                featured: false
            },
            {
                id: 7,
                name: "Pearl Drop Earrings",
                brand: "Elite",
                category: "jewelry",
                price: 1200,
                image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop",
                description: "Cultured pearl drop earrings set in sterling silver with gold accents.",
                colors: ["white", "gold"],
                rating: 4.9,
                reviews: 134,
                featured: true
            },
            {
                id: 8,
                name: "Silk Scarf Collection",
                brand: "Royal",
                category: "accessories",
                price: 320,
                image: "https://images.unsplash.com/photo-1520256862855-398228c41684?w=400&h=400&fit=crop",
                description: "Hand-printed silk scarf with exclusive floral pattern.",
                colors: ["gold", "white"],
                rating: 4.4,
                reviews: 67,
                featured: false
            },
            {
                id: 9,
                name: "Executive Briefcase",
                brand: "LUXE",
                category: "bags",
                price: 1650,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
                description: "Professional leather briefcase with laptop compartment and brass hardware.",
                colors: ["black", "brown"],
                rating: 4.7,
                reviews: 98,
                featured: false
            },
            {
                id: 10,
                name: "Chronograph Sports Watch",
                brand: "Premium",
                category: "watches",
                price: 2800,
                image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&h=400&fit=crop",
                description: "Water-resistant chronograph with titanium case and rubber strap.",
                colors: ["black", "silver"],
                rating: 4.6,
                reviews: 145,
                featured: true
            },
            {
                id: 11,
                name: "Diamond Tennis Bracelet",
                brand: "Elite",
                category: "jewelry",
                price: 3500,
                image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop",
                description: "Classic tennis bracelet featuring brilliant cut diamonds in white gold.",
                colors: ["white", "silver"],
                rating: 5.0,
                reviews: 73,
                featured: true
            },
            {
                id: 12,
                name: "Designer Sunglasses",
                brand: "Royal",
                category: "accessories",
                price: 680,
                image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
                description: "Aviator-style sunglasses with polarized lenses and gold frames.",
                colors: ["gold", "black"],
                rating: 4.3,
                reviews: 189,
                featured: false
            },
            {
                id: 13,
                name: "Crossbody Chain Bag",
                brand: "LUXE",
                category: "bags",
                price: 1450,
                image: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop",
                description: "Quilted leather crossbody bag with gold chain strap.",
                colors: ["black", "white"],
                rating: 4.8,
                reviews: 112,
                featured: true
            },
            {
                id: 14,
                name: "Vintage Pocket Watch",
                brand: "Premium",
                category: "watches",
                price: 1900,
                image: "https://images.unsplash.com/photo-1509048191080-d2dc0227d4ab?w=400&h=400&fit=crop",
                description: "Antique-inspired pocket watch with Roman numerals and chain.",
                colors: ["gold", "silver"],
                rating: 4.7,
                reviews: 56,
                featured: false
            },
            {
                id: 15,
                name: "Statement Ring Set",
                brand: "Elite",
                category: "jewelry",
                price: 950,
                image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop",
                description: "Set of three stackable rings with geometric designs.",
                colors: ["gold", "silver"],
                rating: 4.5,
                reviews: 87,
                featured: false
            },
            {
                id: 16,
                name: "Luxury Passport Holder",
                brand: "Royal",
                category: "accessories",
                price: 280,
                image: "https://images.unsplash.com/photo-1607744851358-97b7dc95b5b1?w=400&h=400&fit=crop",
                description: "Italian leather passport holder with gold embossing.",
                colors: ["brown", "black"],
                rating: 4.4,
                reviews: 145,
                featured: false
            },
            {
                id: 17,
                name: "Tote Bag Supreme",
                brand: "LUXE",
                category: "bags",
                price: 1890,
                image: "https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=400&h=400&fit=crop",
                description: "Spacious leather tote bag perfect for work and travel.",
                colors: ["brown", "black"],
                rating: 4.9,
                reviews: 178,
                featured: true
            },
            {
                id: 18,
                name: "Smart Luxury Watch",
                brand: "Premium",
                category: "watches",
                price: 3800,
                image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=400&fit=crop",
                description: "Connected luxury watch with premium materials and smart features.",
                colors: ["black", "silver"],
                rating: 4.6,
                reviews: 203,
                featured: true
            },
            {
                id: 19,
                name: "Ruby Pendant Necklace",
                brand: "Elite",
                category: "jewelry",
                price: 2400,
                image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop",
                description: "Stunning ruby pendant with diamond accents on gold chain.",
                colors: ["gold"],
                rating: 4.8,
                reviews: 67,
                featured: true
            },
            {
                id: 20,
                name: "Cufflinks Set",
                brand: "Royal",
                category: "accessories",
                price: 420,
                image: "https://images.unsplash.com/photo-1616090264687-b3a8b8b8e4e8?w=400&h=400&fit=crop",
                description: "Sterling silver cufflinks with mother-of-pearl inlay.",
                colors: ["silver", "white"],
                rating: 4.5,
                reviews: 89,
                featured: false
            },
            {
                id: 21,
                name: "Mini Shoulder Bag",
                brand: "LUXE",
                category: "bags",
                price: 980,
                image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop",
                description: "Compact leather shoulder bag with adjustable strap.",
                colors: ["black", "brown", "white"],
                rating: 4.6,
                reviews: 234,
                featured: false
            },
            {
                id: 22,
                name: "Skeleton Automatic Watch",
                brand: "Premium",
                category: "watches",
                price: 4200,
                image: "https://images.unsplash.com/photo-1594576662488-6855bac2d4b4?w=400&h=400&fit=crop",
                description: "Mechanical skeleton watch with visible movement and leather strap.",
                colors: ["gold", "black"],
                rating: 4.9,
                reviews: 78,
                featured: true
            },
            {
                id: 23,
                name: "Emerald Stud Earrings",
                brand: "Elite",
                category: "jewelry",
                price: 1680,
                image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=400&fit=crop",
                description: "Natural emerald stud earrings set in 18k white gold.",
                colors: ["white", "silver"],
                rating: 4.7,
                reviews: 156,
                featured: false
            },
            {
                id: 24,
                name: "Belt Collection",
                brand: "Royal",
                category: "accessories",
                price: 560,
                image: "https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=400&h=400&fit=crop",
                description: "Reversible leather belt with signature buckle design.",
                colors: ["black", "brown"],
                rating: 4.4,
                reviews: 201,
                featured: false
            },
            {
                id: 25,
                name: "Weekend Duffle Bag",
                brand: "LUXE",
                category: "bags",
                price: 1280,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
                description: "Premium leather duffle bag perfect for weekend getaways.",
                colors: ["brown", "black"],
                rating: 4.8,
                reviews: 143,
                featured: true
            },
            {
                id: 26,
                name: "Luxury Digital Watch",
                brand: "Premium",
                category: "watches",
                price: 2600,
                image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&h=400&fit=crop",
                description: "High-tech digital watch with premium titanium construction.",
                colors: ["silver", "black"],
                rating: 4.5,
                reviews: 167,
                featured: false
            },
            {
                id: 27,
                name: "Charm Bracelet",
                brand: "Elite",
                category: "jewelry",
                price: 890,
                image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop",
                description: "Sterling silver charm bracelet with interchangeable charms.",
                colors: ["silver"],
                rating: 4.6,
                reviews: 98,
                featured: false
            },
            {
                id: 28,
                name: "Tech Organizer Case",
                brand: "Royal",
                category: "accessories",
                price: 390,
                image: "https://images.unsplash.com/photo-1607744851358-97b7dc95b5b1?w=400&h=400&fit=crop",
                description: "Leather tech organizer for cables, chargers, and accessories.",
                colors: ["black", "brown"],
                rating: 4.3,
                reviews: 134,
                featured: false
            }
        ];
    }

    bindEvents() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                if (link.classList.contains('home-link')) {
                    this.showHome();
                } else if (link.dataset.category) {
                    this.setCategory(link.dataset.category);
                }
            });
        });

        // Search
        document.getElementById('searchInput').addEventListener('input', (e) => {
            this.setSearch(e.target.value);
        });

        // Filters
        document.getElementById('priceRange').addEventListener('input', (e) => {
            this.setPriceFilter(e.target.value);
        });

        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.setSorting(e.target.value);
        });

        // Brand filters
        document.querySelectorAll('.checkbox-group input[type="checkbox"]').forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                this.updateBrandFilters();
            });
        });

        // Color filters
        document.querySelectorAll('.color-option').forEach(colorOption => {
            colorOption.addEventListener('click', () => {
                this.toggleColorFilter(colorOption.dataset.color);
            });
        });

        // Clear filters
        document.querySelector('.clear-filters').addEventListener('click', () => {
            this.clearAllFilters();
        });

        // View mode
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.setViewMode(btn.dataset.view);
            });
        });

        // Cart and wishlist buttons
        document.getElementById('cartBtn').addEventListener('click', () => {
            this.showCartModal();
        });

        document.getElementById('wishlistBtn').addEventListener('click', () => {
            this.showWishlistModal();
        });

        // Modal close buttons
        document.querySelectorAll('.close-modal').forEach(btn => {
            btn.addEventListener('click', () => {
                this.hideModals();
            });
        });

        // Modal background click
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.hideModals();
                }
            });
        });

        // Checkout
        document.getElementById('checkoutBtn').addEventListener('click', () => {
            this.showCheckoutModal();
        });

        // Checkout form
        document.getElementById('checkoutForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.processOrder();
        });

        // Continue shopping
        document.getElementById('continueShopping').addEventListener('click', () => {
            this.hideModals();
            this.cart = [];
            this.saveCart();
            this.updateCartCount();
            this.updateDisplay();
        });
    }

    initializeHomePage() {
        this.showHome();
        this.populateFeaturedProducts();
        this.populateTrendingProducts();
    }

    showHome() {
        document.getElementById('heroSection').style.display = 'block';
        document.getElementById('mainSection').style.display = 'none';
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        const homeLink = document.querySelector('.home-link');
        if (homeLink) {
            homeLink.classList.add('active');
        }
        
        // Show all home sections
        const homeSectionIds = ['featuredSection', 'trendingSection'];
        const homeSectionClasses = ['featured-section', 'trending-section', 'testimonials-section', 'newsletter-section', 'sale-banner'];
        
        homeSectionIds.forEach(sectionId => {
            const element = document.getElementById(sectionId);
            if (element) {
                element.style.display = 'block';
            }
        });
        
        homeSectionClasses.forEach(sectionClass => {
            const elements = document.getElementsByClassName(sectionClass);
            Array.from(elements).forEach(element => {
                element.style.display = 'block';
            });
        });
    }

    showProducts() {
        document.getElementById('heroSection').style.display = 'none';
        document.getElementById('mainSection').style.display = 'block';
        
        // Hide home sections
        const homeSectionIds = ['featuredSection', 'trendingSection'];
        const homeSectionClasses = ['featured-section', 'trending-section', 'testimonials-section', 'newsletter-section', 'sale-banner'];
        
        homeSectionIds.forEach(sectionId => {
            const element = document.getElementById(sectionId);
            if (element) {
                element.style.display = 'none';
            }
        });
        
        homeSectionClasses.forEach(sectionClass => {
            const elements = document.getElementsByClassName(sectionClass);
            Array.from(elements).forEach(element => {
                element.style.display = 'none';
            });
        });
        
        // Don't automatically set category to 'all' here
        // Let the calling method handle category setting
    }

    populateFeaturedProducts() {
        const featuredProducts = this.products.filter(product => product.featured).slice(0, 6);
        const featuredGrid = document.getElementById('featuredGrid');
        
        featuredGrid.innerHTML = featuredProducts.map(product => {
            const isInWishlist = this.wishlist.some(item => item.id === product.id);
            const stars = '★'.repeat(Math.floor(product.rating));
            
            return `
                <div class="product-card" onclick="app.showProductDetail(${product.id})">
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                        <div class="product-actions">
                            <button class="action-btn ${isInWishlist ? 'active' : ''}" 
                                    onclick="event.stopPropagation(); app.toggleWishlist(${product.id})">
                                <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                            </button>
                            <button class="action-btn" onclick="event.stopPropagation(); app.showProductDetail(${product.id})">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="action-btn" onclick="event.stopPropagation(); app.addToCart(${product.id})">
                                <i class="fas fa-shopping-cart"></i>
                            </button>
                        </div>
                    </div>
                    <div class="product-info">
                        <div class="product-brand">${product.brand}</div>
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-price">$${product.price.toLocaleString()}</div>
                        <div class="product-rating">
                            <div class="stars">${stars}</div>
                            <span class="rating-count">(${product.reviews})</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    populateTrendingProducts() {
        const trendingProducts = this.products
            .sort((a, b) => b.reviews - a.reviews)
            .slice(0, 6);
        const trendingGrid = document.getElementById('trendingGrid');
        
        trendingGrid.innerHTML = trendingProducts.map(product => {
            const isInWishlist = this.wishlist.some(item => item.id === product.id);
            const stars = '★'.repeat(Math.floor(product.rating));
            
            return `
                <div class="product-card" onclick="app.showProductDetail(${product.id})">
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                        <div class="product-actions">
                            <button class="action-btn ${isInWishlist ? 'active' : ''}" 
                                    onclick="event.stopPropagation(); app.toggleWishlist(${product.id})">
                                <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                            </button>
                            <button class="action-btn" onclick="event.stopPropagation(); app.showProductDetail(${product.id})">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="action-btn" onclick="event.stopPropagation(); app.addToCart(${product.id})">
                                <i class="fas fa-shopping-cart"></i>
                            </button>
                        </div>
                    </div>
                    <div class="product-info">
                        <div class="product-brand">${product.brand}</div>
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-price">$${product.price.toLocaleString()}</div>
                        <div class="product-rating">
                            <div class="stars">${stars}</div>
                            <span class="rating-count">(${product.reviews})</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }

    setCategory(category) {
        // Ensure we're showing the products section
        document.getElementById('heroSection').style.display = 'none';
        document.getElementById('mainSection').style.display = 'block';
        
        // Hide home sections
        const homeSections = [
            'featured-section', 'trending-section', 
            'testimonials-section', 'newsletter-section'
        ];
        homeSections.forEach(sectionClass => {
            const elements = document.getElementsByClassName(sectionClass);
            Array.from(elements).forEach(element => {
                element.style.display = 'none';
            });
        });
        
        this.filters.category = category;
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        const activeLink = document.querySelector(`[data-category="${category}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }

        // Update section title
        const titles = {
            all: 'All Products',
            bags: 'Luxury Bags',
            watches: 'Premium Watches',
            jewelry: 'Fine Jewelry',
            accessories: 'Exclusive Accessories'
        };
        const sectionTitleElement = document.getElementById('sectionTitle');
        if (sectionTitleElement) {
            sectionTitleElement.textContent = titles[category] || 'Products';
        }

        this.updateDisplay();
    }

    setSearch(query) {
        this.filters.search = query.toLowerCase();
        this.updateDisplay();
    }

    setPriceFilter(maxPrice) {
        this.filters.priceMax = parseInt(maxPrice);
        document.getElementById('maxPrice').textContent = `$${maxPrice}`;
        this.updateDisplay();
    }

    setSorting(sortBy) {
        this.sortBy = sortBy;
        this.updateDisplay();
    }

    updateBrandFilters() {
        const checkedBrands = [];
        document.querySelectorAll('.checkbox-group input[type="checkbox"]:checked').forEach(checkbox => {
            checkedBrands.push(checkbox.value);
        });
        this.filters.brands = checkedBrands;
        this.updateDisplay();
    }

    toggleColorFilter(color) {
        const colorIndex = this.filters.colors.indexOf(color);
        const colorOption = document.querySelector(`[data-color="${color}"]`);
        
        if (colorIndex === -1) {
            this.filters.colors.push(color);
            colorOption.classList.add('active');
        } else {
            this.filters.colors.splice(colorIndex, 1);
            colorOption.classList.remove('active');
        }
        this.updateDisplay();
    }

    clearAllFilters() {
        this.filters = {
            category: 'all',
            priceMax: 5000,
            brands: ['luxe', 'premium', 'elite', 'royal'],
            colors: [],
            search: ''
        };

        // Reset UI
        document.getElementById('priceRange').value = 5000;
        document.getElementById('maxPrice').textContent = '$5000';
        document.getElementById('sortSelect').value = 'featured';
        document.getElementById('searchInput').value = '';
        
        document.querySelectorAll('.checkbox-group input[type="checkbox"]').forEach(checkbox => {
            checkbox.checked = true;
        });

        document.querySelectorAll('.color-option').forEach(option => {
            option.classList.remove('active');
        });

        this.sortBy = 'featured';
        this.updateDisplay();
    }

    setViewMode(mode) {
        this.viewMode = mode;
        
        document.querySelectorAll('.view-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-view="${mode}"]`).classList.add('active');

        const grid = document.getElementById('productsGrid');
        if (mode === 'list') {
            grid.classList.add('list-view');
        } else {
            grid.classList.remove('list-view');
        }
    }

    getFilteredProducts() {
        let filtered = this.products.filter(product => {
            // Category filter
            if (this.filters.category !== 'all' && product.category !== this.filters.category) {
                return false;
            }

            // Price filter
            if (product.price > this.filters.priceMax) {
                return false;
            }

            // Brand filter
            if (!this.filters.brands.includes(product.brand.toLowerCase())) {
                return false;
            }

            // Color filter
            if (this.filters.colors.length > 0) {
                const hasMatchingColor = product.colors.some(color => 
                    this.filters.colors.includes(color)
                );
                if (!hasMatchingColor) return false;
            }

            // Search filter
            if (this.filters.search) {
                const searchTerm = this.filters.search;
                const searchFields = [
                    product.name.toLowerCase(),
                    product.brand.toLowerCase(),
                    product.description.toLowerCase()
                ];
                const hasMatch = searchFields.some(field => field.includes(searchTerm));
                if (!hasMatch) return false;
            }

            return true;
        });

        // Sort products
        switch (this.sortBy) {
            case 'price-low':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'newest':
                filtered.sort((a, b) => b.id - a.id);
                break;
            case 'featured':
            default:
                filtered.sort((a, b) => {
                    if (a.featured && !b.featured) return -1;
                    if (!a.featured && b.featured) return 1;
                    return b.rating - a.rating;
                });
                break;
        }

        return filtered;
    }

    updateDisplay() {
        const grid = document.getElementById('productsGrid');
        const loading = document.getElementById('loading');
        
        loading.style.display = 'block';
        grid.innerHTML = '';

        setTimeout(() => {
            const products = this.getFilteredProducts();
            
            products.forEach(product => {
                const productCard = this.createProductCard(product);
                grid.appendChild(productCard);
            });

            loading.style.display = 'none';
        }, 300);
    }

    createProductCard(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.setAttribute('data-product-id', product.id);

        const isInWishlist = this.wishlist.some(item => item.id === product.id);
        const stars = '★'.repeat(Math.floor(product.rating)) + (product.rating % 1 ? '☆' : '');

        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-actions">
                    <button class="action-btn wishlist-action ${isInWishlist ? 'active' : ''}" 
                            data-action="wishlist" data-product-id="${product.id}">
                        <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <button class="action-btn" data-action="view" data-product-id="${product.id}">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="action-btn" data-action="cart" data-product-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <div class="product-brand">${product.brand}</div>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toLocaleString()}</div>
                <div class="product-rating">
                    <div class="stars">
                        ${stars}
                    </div>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
            </div>
        `;

        // Bind action events
        card.querySelectorAll('.action-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const action = btn.dataset.action;
                const productId = parseInt(btn.dataset.productId);
                
                switch (action) {
                    case 'wishlist':
                        this.toggleWishlist(productId);
                        break;
                    case 'view':
                        this.showProductDetail(productId);
                        break;
                    case 'cart':
                        this.addToCart(productId);
                        break;
                }
            });
        });

        // Product card click to view details
        card.addEventListener('click', () => {
            this.showProductDetail(product.id);
        });

        return card;
    }

    addToCart(productId, quantity = 1) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                ...product,
                quantity: quantity
            });
        }

        this.saveCart();
        this.updateCartCount();
        this.showNotification(`${product.name} added to cart`);
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
        this.updateCartCount();
        this.updateCartDisplay();
    }

    updateCartQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeFromCart(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
                this.updateCartDisplay();
            }
        }
    }

    toggleWishlist(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const existingIndex = this.wishlist.findIndex(item => item.id === productId);
        const wishlistBtn = document.querySelector(`[data-action="wishlist"][data-product-id="${productId}"]`);
        
        if (existingIndex === -1) {
            this.wishlist.push(product);
            wishlistBtn.classList.add('active');
            wishlistBtn.querySelector('i').className = 'fas fa-heart';
            this.showNotification(`${product.name} added to wishlist`);
        } else {
            this.wishlist.splice(existingIndex, 1);
            wishlistBtn.classList.remove('active');
            wishlistBtn.querySelector('i').className = 'far fa-heart';
            this.showNotification(`${product.name} removed from wishlist`);
        }

        this.saveWishlist();
        this.updateWishlistCount();
    }

    showProductDetail(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const modal = document.getElementById('productModal');
        const detailContainer = modal.querySelector('.product-detail');
        const isInWishlist = this.wishlist.some(item => item.id === product.id);

        detailContainer.innerHTML = `
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-detail-info">
                <div class="brand">${product.brand}</div>
                <h2>${product.name}</h2>
                <div class="price">$${product.price.toLocaleString()}</div>
                <p class="product-description">${product.description}</p>
                
                <div class="product-options">
                    <div class="option-group">
                        <label>Available Colors:</label>
                        <div class="color-options">
                            ${product.colors.map(color => 
                                `<span class="color-option-detail" style="background: ${this.getColorValue(color)}; border: 2px solid #ddd; width: 30px; height: 30px; border-radius: 50%; display: inline-block; margin-right: 10px;"></span>`
                            ).join('')}
                        </div>
                    </div>
                </div>
                
                <div class="product-actions-detail">
                    <button class="add-to-cart-btn" data-product-id="${product.id}">
                        Add to Cart
                    </button>
                    <button class="wishlist-detail-btn ${isInWishlist ? 'active' : ''}" data-product-id="${product.id}">
                        <i class="${isInWishlist ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
            </div>
        `;

        // Bind events
        detailContainer.querySelector('.add-to-cart-btn').addEventListener('click', () => {
            this.addToCart(product.id);
            this.hideModals();
        });

        detailContainer.querySelector('.wishlist-detail-btn').addEventListener('click', () => {
            this.toggleWishlist(product.id);
            const btn = detailContainer.querySelector('.wishlist-detail-btn');
            const isNowInWishlist = this.wishlist.some(item => item.id === product.id);
            btn.classList.toggle('active', isNowInWishlist);
            btn.querySelector('i').className = isNowInWishlist ? 'fas fa-heart' : 'far fa-heart';
        });

        modal.classList.add('active');
    }

    getColorValue(colorName) {
        const colorMap = {
            black: '#000000',
            brown: '#8B4513',
            gold: '#FFD700',
            silver: '#C0C0C0',
            white: '#FFFFFF'
        };
        return colorMap[colorName] || '#cccccc';
    }

    showCartModal() {
        const modal = document.getElementById('cartModal');
        this.updateCartDisplay();
        modal.classList.add('active');
    }

    updateCartDisplay() {
        const cartItems = document.getElementById('cartItems');
        const cartEmpty = document.getElementById('cartEmpty');
        const cartFooter = document.getElementById('cartFooter');
        const cartTotal = document.getElementById('cartTotal');

        if (this.cart.length === 0) {
            cartItems.style.display = 'none';
            cartEmpty.style.display = 'block';
            cartFooter.style.display = 'none';
        } else {
            cartItems.style.display = 'block';
            cartEmpty.style.display = 'none';
            cartFooter.style.display = 'flex';

            cartItems.innerHTML = this.cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toLocaleString()}</p>
                    </div>
                    <div class="quantity-controls">
                        <button class="quantity-btn" data-action="decrease" data-product-id="${item.id}">
                            <i class="fas fa-minus"></i>
                        </button>
                        <input type="number" class="quantity-input" value="${item.quantity}" 
                               min="1" data-product-id="${item.id}">
                        <button class="quantity-btn" data-action="increase" data-product-id="${item.id}">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <button class="remove-item" data-product-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `).join('');

            // Bind quantity controls
            cartItems.querySelectorAll('.quantity-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const productId = parseInt(btn.dataset.productId);
                    const item = this.cart.find(item => item.id === productId);
                    const action = btn.dataset.action;
                    
                    if (action === 'increase') {
                        this.updateCartQuantity(productId, item.quantity + 1);
                    } else {
                        this.updateCartQuantity(productId, item.quantity - 1);
                    }
                });
            });

            cartItems.querySelectorAll('.quantity-input').forEach(input => {
                input.addEventListener('change', () => {
                    const productId = parseInt(input.dataset.productId);
                    const quantity = parseInt(input.value);
                    this.updateCartQuantity(productId, quantity);
                });
            });

            cartItems.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', () => {
                    const productId = parseInt(btn.dataset.productId);
                    this.removeFromCart(productId);
                });
            });

            const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            cartTotal.textContent = total.toLocaleString();
        }
    }

    showWishlistModal() {
        const modal = document.getElementById('wishlistModal');
        this.updateWishlistDisplay();
        modal.classList.add('active');
    }

    updateWishlistDisplay() {
        const wishlistItems = document.getElementById('wishlistItems');
        const wishlistEmpty = document.getElementById('wishlistEmpty');

        if (this.wishlist.length === 0) {
            wishlistItems.style.display = 'none';
            wishlistEmpty.style.display = 'block';
        } else {
            wishlistItems.style.display = 'block';
            wishlistEmpty.style.display = 'none';

            wishlistItems.innerHTML = this.wishlist.map(item => `
                <div class="cart-item">
                    <div class="cart-item-image">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <p>$${item.price.toLocaleString()}</p>
                    </div>
                    <button class="checkout-btn" data-action="move-to-cart" data-product-id="${item.id}">
                        Add to Cart
                    </button>
                    <button class="remove-item" data-action="remove-wishlist" data-product-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `).join('');

            // Bind wishlist actions
            wishlistItems.querySelectorAll('[data-action="move-to-cart"]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const productId = parseInt(btn.dataset.productId);
                    this.addToCart(productId);
                });
            });

            wishlistItems.querySelectorAll('[data-action="remove-wishlist"]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const productId = parseInt(btn.dataset.productId);
                    this.toggleWishlist(productId);
                    this.updateWishlistDisplay();
                });
            });
        }
    }

    showCheckoutModal() {
        if (this.cart.length === 0) return;

        const modal = document.getElementById('checkoutModal');
        const checkoutItems = document.getElementById('checkoutItems');
        const checkoutSubtotal = document.getElementById('checkoutSubtotal');
        const checkoutTotal = document.getElementById('checkoutTotal');

        checkoutItems.innerHTML = this.cart.map(item => `
            <div class="checkout-item">
                <span>${item.name} x ${item.quantity}</span>
                <span>$${(item.price * item.quantity).toLocaleString()}</span>
            </div>
        `).join('');

        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        checkoutSubtotal.textContent = `$${subtotal.toLocaleString()}`;
        checkoutTotal.textContent = `$${subtotal.toLocaleString()}`;

        this.hideModals();
        modal.classList.add('active');
    }

    processOrder() {
        const orderNumber = Math.random().toString(36).substr(2, 9).toUpperCase();
        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        document.getElementById('orderNumber').textContent = orderNumber;
        document.getElementById('orderTotal').textContent = total.toLocaleString();

        this.hideModals();
        document.getElementById('orderModal').classList.add('active');
    }

    hideModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }

    updateCartCount() {
        const count = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        document.getElementById('cartCount').textContent = count;
    }

    updateWishlistCount() {
        document.getElementById('wishlistCount').textContent = this.wishlist.length;
    }

    saveCart() {
        localStorage.setItem('luxe-cart', JSON.stringify(this.cart));
    }

    saveWishlist() {
        localStorage.setItem('luxe-wishlist', JSON.stringify(this.wishlist));
    }

    showNotification(message) {
        // Create notification element if it doesn't exist
        let notification = document.getElementById('notification');
        if (!notification) {
            notification = document.createElement('div');
            notification.id = 'notification';
            notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: var(--primary-gold);
                color: white;
                padding: 15px 20px;
                border-radius: 8px;
                box-shadow: 0 4px 20px rgba(0,0,0,0.2);
                z-index: 3000;
                transform: translateX(400px);
                transition: transform 0.3s ease;
                font-weight: 500;
            `;
            document.body.appendChild(notification);
        }

        notification.textContent = message;
        notification.style.transform = 'translateX(0)';

        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
        }, 3000);
    }
}

// Global variable to store app instance
let app;

// Global functions for home page interactions
function showProducts() {
    app.setCategory('all');
}

function showHome() {
    app.showHome();
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail').value;
    if (email && email.includes('@')) {
        app.showNotification('Thank you for subscribing to our newsletter!');
        document.getElementById('newsletterEmail').value = '';
    } else {
        app.showNotification('Please enter a valid email address');
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    app = new EcommerceApp();
});
