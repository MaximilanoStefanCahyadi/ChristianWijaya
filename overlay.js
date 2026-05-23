function initSearchOverlay() {
    const overlay = document.getElementById('searchOverlay');
    const closeBtn = document.getElementById('close-search-overlay');
    
    if (!overlay || !closeBtn) return;


    closeBtn.addEventListener('click', function() {
        closeSearchOverlay();
    });

    window.closeSearchOverlay = function() {
        overlay.classList.remove('active');
        overlay.classList.add('closing');
        document.body.classList.remove('overlay-active');
        document.body.style.overflow = '';
        closeBtn.style.display = 'none';
        setTimeout(() => {
            overlay.classList.remove('closing');
            overlay.style.display = 'none';
        }, 350);
    }

 
    window.openSearchOverlay = function() {
        overlay.style.display = 'block';
        overlay.classList.remove('closing');
        setTimeout(() => {
            overlay.classList.add('active');
        }, 10);
        document.body.classList.add('overlay-active');
        document.body.style.overflow = 'hidden';
        closeBtn.style.display = 'inline-block';
        const searchInput = overlay.querySelector('.search-input');
        if (searchInput) {
            setTimeout(() => searchInput.focus(), 200);
        }
    }

   
    document.querySelectorAll('.nav-icons [alt="Search"]').forEach(searchIcon => {
        searchIcon.parentElement.addEventListener('click', function(e) {
            e.preventDefault();
            openSearchOverlay();
        });
    });
}


document.addEventListener('DOMContentLoaded', initSearchOverlay);

document.addEventListener('DOMContentLoaded', function() {
    const overlay = document.getElementById('searchOverlay');
    if (!overlay) return;

 
    function setupCategoryFilter() {
        const overlayCategoryItems = overlay.querySelectorAll('.category-item');
        const overlayProductCards = overlay.querySelectorAll('.product-card');

        overlayCategoryItems.forEach(item => {
            item.onclick = function() {
                const category = this.dataset.category;
                overlayCategoryItems.forEach(cat => cat.classList.remove('active'));
                this.classList.add('active');
                overlayProductCards.forEach(card => {
                    const cardCategory = card.dataset.category;
                    if (category === 'new-release' || cardCategory === category) {
    card.style.display = '';
} else {
    card.style.display = 'none';
}
                });
            };
        });
    }

   
    const openBtn = document.getElementById('open-search-overlay');
    if (openBtn) {
        openBtn.addEventListener('click', function() {
            setTimeout(setupCategoryFilter, 50);
        });
    }
    
    setupCategoryFilter();
});


window.PRODUCTS_DB = [
    {
        id: "extra-pocket-l19",
        name: "Extra Pocket L19",
        category: "new-release",
        image: "assets/Extra Pocket L19 M.png",
        price: 1199.00,
        currency: "$",
        description: "A versatile luxury bag with extra pockets for daily essentials.",
    },
    {
        id: "babouche-charms",
        name: "Babouche Charms Walk Loafer",
        category: "shoes",
        image: "assets/Babouche Charms.png",
        price: 1299.00,
        currency: "$",
        description: "Elegant loafers with signature charms, crafted for comfort.",
    },
    {
        id: "dorothy-hat",
        name: "Dorothy Hat",
        category: "hats",
        image: "assets/Dorothy Hat.png",
        price: 1199.00,
        currency: "$",
        description: "Classic hat with modern silhouette, perfect for sunny days.",
    },
    {
        id: "frederico-shirt",
        name: "Frederico Shirt",
        category: "shirts",
        image: "assets/Frederico Shirt.png",
        price: 2499.00,
        currency: "$",
        description: "Premium linen shirt with timeless elegance.",
    },
    {
        id: "aida-poncho",
        name: "Aida Poncho",
        category: "dresses",
        image: "assets/Aida Poncho.png",
        price: 2499.00,
        currency: "$",
        description: "Lightweight poncho dress for effortless summer style.",
    },
    {
        id: "othello-trousers",
        name: "Othello Trousers",
        category: "trousers",
        image: "assets/Othello Trousers.png",
        price: 2499.00,
        currency: "$",
        description: "Tailored trousers with a modern fit and luxurious fabric.",
    },
    {
        id: "andre-shirt",
        name: "Andre Shirt",
        category: "shirts",
        image: "assets/AndreShirt.avif",
        price: 2499.00,
        currency: "$",
        description: "Tailored trousers with a modern fit and luxurious fabric.",
    },
    {
        id: "angelo-bermuda-short",
        name: "Angelo Bermuda Shorts",
        category: "pants",
        image: "assets/AngeloBermudaShorts.avif",
        price: 1299.00,
        currency: "$",
        description: "Tailored trousers with a modern fit and luxurious fabric.",
    },
    {
        id: "cardo-veneziano-tie-band",
        name: "Cardo Veneziano Tie Band",
        category: "accessories",
        image: "assets/Cardo Veneziano Tie Band.png",
        price: 1299.00,
        currency: "$",
        description: "Tailored trousers with a modern fit and luxurious fabric.",
    },
    {
        id: "clem-bouson",
        name: "Clem Bouson",
        category: "shirts",
        image: "assets/Clem Bouson.png",
        price: 2499.00,
        currency: "$",
        description: "Tailored trousers with a modern fit and luxurious fabric.",
    },
    {
        id: "leo-sandal",
        name: "Leo Sandal",
        category: "shoes",
        image: "assets/Leo Sandal.png",
        price: 1299.00,
        currency: "$",
        description: "Tailored trousers with a modern fit and luxurious fabric.",
    },
    {
        id: "petra-skirt",
        name: "Petra Skirt",
        category: "pants",
        image: "assets/Petra Skirt.png",
        price: 1299.00,
        currency: "$",
        description: "Tailored trousers with a modern fit and luxurious fabric.",
    },
    {
        id: "polo-shirt",
        name: "Polo Shirt",
        category: "shirts",
        image: "assets/Polo Shirt.png",
        price: 2499.00,
        currency: "$",
        description: "Tailored trousers with a modern fit and luxurious fabric.",
    },
    {
        id: "seaside-walk-espadrille",
        name: "Seaside Walk Espadrille",
        category: "shoes",
        image: "assets/Seaside Walk Espadrille.png",
        price: 1299.00,
        currency: "$",
        description: "Tailored trousers with a modern fit and luxurious fabric.",
    },
    {
        id: "spagna-glasses",
        name: "Spagna Sunglasses",
        category: "accessories",
        image: "assets/SpagnaSunglasses.avif",
        price: 199.00,
        currency: "$",
        description: "Tailored trousers with a modern fit and luxurious fabric.",
    },
    {
        id: "vera-sandal",
        name: "Vera Sandal",
        category: "shoes",
        image: "assets/VeraSandal.avif",
        price: 1299.00,
        currency: "$",
        description: "Tailored trousers with a modern fit and luxurious fabric.",
    },
];

window.WISHLIST = {
    get() {
        try {
            return JSON.parse(localStorage.getItem('wishlist') || "[]");
        } catch {
            return [];
        }
    },
    add(productId) {
        const wishlist = this.get();
        if (!wishlist.includes(productId)) {
            wishlist.push(productId);
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
        }
    },
    remove(productId) {
        let wishlist = this.get();
        wishlist = wishlist.filter(id => id !== productId);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
    },
    has(productId) {
        return this.get().includes(productId);
    }
};


window.renderSearchOverlayProducts = function(category = "new-release", searchQuery = "") {
    const grid = document.getElementById('productGrid');
    if (!grid) return;
    
    grid.innerHTML = "";
    let products = window.PRODUCTS_DB;
    
    
    if (category !== "new-release") {
        products = products.filter(p => p.category === category);
    }
    
    
    if (searchQuery) {
        const query = searchQuery.toLowerCase();
        products = products.filter(p => 
            p.name.toLowerCase().includes(query) || 
            p.description.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query)
        );
    }

    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.dataset.category = product.category;
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" class="product-img">
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">${product.currency} ${product.price.toFixed(2)}</div>
                <button class="btn-add-wishlist" data-id="${product.id}">
                    ${window.WISHLIST.has(product.id) ? "In Wishlist" : "Add to Wishlist"}
                </button>
                <button class="btn-detail" data-id="${product.id}">
                    Details
                </button>
            </div>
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
    grid.querySelectorAll('.btn-detail').forEach(btn => {
        btn.onclick = function() {
            const id = this.dataset.id;
            const product = window.PRODUCTS_DB.find(p => p.id === id);
            if(product.name === "Extra Pocket L19") {
                window.location.href = "product-detail.html?id=" + encodeURIComponent(product.id);
            }

            if (product && product.name !== "Extra Pocket L19") {
                alert(`${product.name}\n\n${product.description}\n\nPrice: ${product.currency} ${product.price.toFixed(2)}`);
            } 
        };
    });
};


document.addEventListener('DOMContentLoaded', function() {
    const overlay = document.getElementById('searchOverlay');
    const searchInput = document.getElementById('searchInput');
    if (!overlay || !searchInput) return;

    let currentCategory = "new-release";

    
    searchInput.addEventListener('input', function(e) {
        const searchQuery = e.target.value;
        window.renderSearchOverlayProducts(currentCategory, searchQuery);
    });

    function setupCategoryFilter() {
        const overlayCategoryItems = overlay.querySelectorAll('.category-item');
        overlayCategoryItems.forEach(item => {
            item.onclick = function() {
                const category = this.dataset.category;
                currentCategory = category;
                overlayCategoryItems.forEach(cat => cat.classList.remove('active'));
                this.classList.add('active');
                window.renderSearchOverlayProducts(category, searchInput.value);
            };
        });
    }

    
    const openBtn = document.getElementById('open-search-overlay');
    if (openBtn) {
        openBtn.addEventListener('click', function() {
            setTimeout(() => {
                window.renderSearchOverlayProducts();
                setupCategoryFilter();
            }, 50);
        });
    }
    window.renderSearchOverlayProducts();
    setupCategoryFilter();
});
