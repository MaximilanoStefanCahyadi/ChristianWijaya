document.addEventListener('DOMContentLoaded', function() {
    console.log('Christian Wijaya Fashion Website Loaded');
    initializeWebsite();

    const openBtn = document.getElementById('open-search-overlay');
    const closeBtn = document.getElementById('close-search-overlay');
    const overlay = document.getElementById('searchOverlay');
    const searchInput = document.getElementById('searchInput');
    const body = document.body;

    if (openBtn && overlay && closeBtn) {
        openBtn.addEventListener('click', function(e) {
            e.preventDefault();
            overlay.classList.remove('closing');
            overlay.style.display = 'block'; 
            setTimeout(() => {
                overlay.classList.add('active');
            }, 10);
            body.classList.add('overlay-active');
            setTimeout(() => { searchInput && searchInput.focus(); }, 200);
            document.body.style.overflow = 'hidden';
            closeBtn.style.display = 'inline-block';
            openBtn.style.display = 'none';
        });
        closeBtn.addEventListener('click', function() {
            overlay.classList.remove('active');
            overlay.classList.add('closing');
            body.classList.remove('overlay-active');
            document.body.style.overflow = '';
            closeBtn.style.display = 'none';
            
            const openBtn = document.getElementById('open-search-overlay');
            if (openBtn) openBtn.style.display = 'inline-block';
            
            setTimeout(() => {
                overlay.classList.remove('closing');
                overlay.style.display = 'none';
            }, 350);
        });
    }
});


function initializeWebsite() {
    initStickyHeader();
    initSmoothScrolling();
    initProductInteractions();
    initCategoryHovers();
    initScrollAnimations();
    initNavigationFeatures();
    initFormValidation();
    initLoadingStates();
    initResponsiveMenu();
}


function initStickyHeader() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
      
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}


function initSmoothScrolling() {

    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}


function initProductInteractions() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const productImage = card.querySelector('.product-image');
        const productTitle = card.querySelector('.product-title');
        const productPrice = card.querySelector('.product-price');
        
        
        card.addEventListener('click', function() {
            showProductDetails(productTitle.textContent, productPrice.textContent);
        });
        
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            productImage.style.transform = 'scale(1.05)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            productImage.style.transform = 'scale(1)';
        });
        
        
        productImage.addEventListener('click', function(e) {
            e.stopPropagation();
            showImageModal(this);
        });
    });
}


function initCategoryHovers() {
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const categoryTitle = this.querySelector('.category-title').textContent;
            navigateToCategory(categoryTitle);
        });
        
        
        card.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
}


function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                
                
                if (entry.target.classList.contains('product-card') || 
                    entry.target.classList.contains('category-card') || 
                    entry.target.classList.contains('service-card')) {
                    staggerAnimation(entry.target);
                }
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll(
        '.product-card, .category-card, .service-card, .hero-content'
    );
    
    animatedElements.forEach(el => observer.observe(el));
}

function initNavigationFeatures() {
    const navIcons = document.querySelectorAll('.nav-icons span');
    
    navIcons.forEach((icon, index) => {
        icon.addEventListener('click', function() {
            switch(index) {
                case 0: 
                    toggleSearch();
                    break;
                case 1: 
                    toggleUserMenu();
                    break;
                case 2: 
                    toggleCart();
                    break;
            }
        });
    });
}

function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            validateForm(this); 
        });
    });
}

function initLoadingStates() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            if (!this.classList.contains('loading')) {
                showLoadingState(this);
            }
        });
    });
}

function initResponsiveMenu() {
}


function showMenProducts() {
    document.getElementById('tab-men').classList.add('active');
    document.getElementById('tab-women').classList.remove('active');
    renderMainProductGrid("men");
}
function showWomenProducts() {
    document.getElementById('tab-men').classList.remove('active');
    document.getElementById('tab-women').classList.add('active');
    renderMainProductGrid("women");
}

(function() {
    const items = document.querySelectorAll('.the-look-item');
    const dots = document.querySelectorAll('.the-look-dot');
    const left = document.querySelector('.the-look-arrow.left');
    const right = document.querySelector('.the-look-arrow.right');
    let current = 0;

    function showItem(idx) {
        items.forEach((item, i) => item.style.display = i === idx ? '' : 'none');
        dots.forEach((dot, i) => dot.classList.toggle('active', i === idx));
    }

    if (items.length > 0 && dots.length > 0) {
        showItem(0);
        left.addEventListener('click', function() {
            current = (current - 1 + items.length) % items.length;
            showItem(current);
        });
        right.addEventListener('click', function() {
            current = (current + 1) % items.length;
            showItem(current);
        });
        dots.forEach((dot, i) => {
            dot.addEventListener('click', function() {
                current = i;
                showItem(current);
            });
        });
    }
})();


window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const hero = document.querySelector('.hero');
    if (!header || !hero) return;
    const heroRect = hero.getBoundingClientRect();
    if (heroRect.bottom > 90) {
        header.classList.add('transparent');
    } else {
        header.classList.remove('transparent');
    }
});

document.addEventListener('DOMContentLoaded', function() {
    var accountIcon = document.getElementById('header-account-icon');
    if (accountIcon) {
        accountIcon.style.cursor = 'pointer';
        accountIcon.addEventListener('click', function() {
            window.location.href = 'account.html';
        });
    }
});

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.nav-icons').forEach(navIcons => {
        const icons = navIcons.querySelectorAll('span, a, button');
        icons.forEach((icon, idx) => {
            const img = icon.querySelector('img');
            if (!img) return;
            const alt = img.alt ? img.alt.toLowerCase() : '';
            if (alt.includes('search')) {
                icon.style.cursor = 'pointer';
                icon.addEventListener('click', function(e) {
                    e.preventDefault();
                    const overlay = document.getElementById('searchOverlay');
                    const closeBtn = document.getElementById('close-search-overlay');
                    if (overlay) {
                        overlay.style.display = 'block';
                        overlay.classList.remove('closing');
                        setTimeout(() => {
                            overlay.classList.add('active');
                        }, 10);
                        document.body.classList.add('overlay-active');
                        document.body.style.overflow = 'hidden';
                        if (closeBtn) closeBtn.style.display = 'inline-block';
                        let searchInput = overlay.querySelector('.search-input');
                        if (!searchInput) searchInput = overlay.querySelector('input[type="text"], input[type="search"]');
                        setTimeout(() => { if (searchInput) searchInput.focus(); }, 200);
                    } else {
                        showNotification('Search overlay not found on this page.');
                    }
                });
            }
            else if (alt.includes('account') || alt.includes('user')) {
                icon.style.cursor = 'pointer';
                icon.addEventListener('click', function() {
                    window.location.href = 'account.html';
                });
            }
            else if (alt.includes('whislist') || alt.includes('wishlist') || alt.includes('cart')) {
                icon.style.cursor = 'pointer';
                icon.addEventListener('click', function() {
                    window.location.href = 'wishlist.html';
                });
            }
        });
    });
});


function renderMainProductGrid(category = "men") {
    const grid = document.getElementById('product-grid');
    if (!grid || !window.PRODUCTS_DB) return;

    const menIds = [
        "clem-bouson",
        "polo-shirt",
        "othello-trousers",
        "seaside-walk-espadrille"
    ];
    const womenIds = [
        "aida-poncho",
        "petra-skirt",
        "cardo-veneziano-tie-band",
        "leo-sandal"
    ];

    let products;
    if (category === "men") {
        products = window.PRODUCTS_DB.filter(p => menIds.includes(p.id));
    } else if (category === "women") {
        products = window.PRODUCTS_DB.filter(p => womenIds.includes(p.id));
    } else if (category === "accessories") {
        products = window.PRODUCTS_DB.filter(p => p.category === "accessories");
    } else if (category === "pants") {
        products = window.PRODUCTS_DB.filter(p => p.category === "pants");
    } else {
        products = [];
    }

    grid.innerHTML = "";
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = `product-card ${category}-product`;
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" style="width:100%;height:100%;object-fit:cover;border-radius:8px;">
            </div>
            <div class="product-title">${product.name}</div>
            <div class="product-price">${product.currency} ${product.price.toFixed(2)}</div>
            <button class="btn-add-wishlist" data-id="${product.id}" style="margin-top:8px;padding:6px 18px;border-radius:20px;background:#a16800;color:#fff;border:none;cursor:pointer;">
                ${window.WISHLIST && window.WISHLIST.has(product.id) ? "In Wishlist" : "Add to Wishlist"}
            </button>
        `;
        grid.appendChild(card);
    });

    grid.querySelectorAll('.btn-add-wishlist').forEach(btn => {
        btn.onclick = function() {
            const id = this.dataset.id;
            window.WISHLIST.add(id);
            this.textContent = "In Wishlist";
        };
    });
}

window.showMenProducts = function() {
    document.getElementById('tab-men').classList.add('active');
    document.getElementById('tab-women').classList.remove('active');
    renderMainProductGrid("men");
};
window.showWomenProducts = function() {
    document.getElementById('tab-men').classList.remove('active');
    document.getElementById('tab-women').classList.add('active');
    renderMainProductGrid("women");
};

document.addEventListener('DOMContentLoaded', function() {
    if (window.PRODUCTS_DB) {
        renderMainProductGrid("men");
    }
});
