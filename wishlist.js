let itemCount = 3;

function removeItem(button) {
    const item = button.closest('.wishlist-item');
    item.style.opacity = '0';
    item.style.transform = 'translateX(100px)';
    
    setTimeout(() => {
        item.remove();
        itemCount--;
        updateHeader();
        
        if (itemCount === 0) {
            document.querySelector('.wishlist-items').style.display = 'none';
            document.getElementById('emptyState').style.display = 'block';
            document.querySelector('.checkout-btn').style.display = 'none';
        }
    }, 300);
}

function updateHeader() {
    const headerP = document.querySelector('.header p');
    if (itemCount === 1) {
        headerP.textContent = 'You have collected 1 product in your wishlist';
    } else if (itemCount > 1) {
        headerP.textContent = `You have collected ${itemCount} products in your wishlist`;
    } else {
        headerP.textContent = 'Your wishlist is empty';
    }
}

function checkout() {
    alert('Proceeding to checkout...');
}


document.querySelectorAll('.wishlist-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.backgroundColor = '#fefefe';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '#fff';
    });
});




function renderWishlist() {
    const wishlistContainer = document.querySelector('.wishlist-items');
    const emptyState = document.getElementById('emptyState');
  
    const headerP = document.querySelector('.wishlist-header p');
    if (!wishlistContainer) return;

    const wishlistIds = (JSON.parse(localStorage.getItem('wishlist') || '[]'));
  
    const products = (window.PRODUCTS_DB || []).filter(p => wishlistIds.includes(p.id));

    wishlistContainer.innerHTML = '';
    if (products.length === 0) {
        wishlistContainer.style.display = 'none';
        if (emptyState) emptyState.style.display = '';
        if (headerP) headerP.textContent = 'Your wishlist is empty';
        return;
    }
    wishlistContainer.style.display = '';
    if (emptyState) emptyState.style.display = 'none';


    if (headerP) {
        if (products.length === 1) {
            headerP.textContent = 'You have collected 1 product in your wishlist';
        } else {
            headerP.textContent = `You have collected ${products.length} products in your wishlist`;
        }
    }

    products.forEach(product => {
        const item = document.createElement('div');
        item.className = 'wishlist-item';
        item.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-img">
            </div>
            <div class="product-details">
                <button class="remove-btn" data-id="${product.id}">&times;</button>
                <div class="product-name">${product.name}</div>
                <div class="product-material">${product.material || ''}</div>
                <div class="product-code">${product.code || ''}</div>
                <div class="product-price">${product.currency} ${product.price.toLocaleString(undefined, {minimumFractionDigits:2})}</div>
                <hr>
                <div class="product-color">
                    <span class="color-icon">🧵</span>
                    <span>${product.color ? 'Color : ' + product.color : ''}</span>
                </div>
                <div class="product-link">
                    Access full product description: <a href="#" class="wishlist-product-detail" data-id="${product.id}">Product details</a>
                </div>
            </div>
        `;
        wishlistContainer.appendChild(item);
    });

    wishlistContainer.querySelectorAll('.remove-btn').forEach(btn => {
        btn.onclick = function() {
            const id = this.dataset.id;
            let ids = JSON.parse(localStorage.getItem('wishlist') || '[]');
            ids = ids.filter(pid => pid !== id);
            localStorage.setItem('wishlist', JSON.stringify(ids));
            renderWishlist();
        };
    });


    wishlistContainer.querySelectorAll('.wishlist-product-detail').forEach(link => {
        link.onclick = function(e) {
            e.preventDefault();
            const id = this.dataset.id;
            const product = (window.PRODUCTS_DB || []).find(p => p.id === id);
            if (product) {
                showProductDetailModal(product);
            }
        };
    });
}


document.addEventListener('DOMContentLoaded', function() {
    renderWishlist();
});


window.refreshWishlist = renderWishlist;


function showProductDetailModal(product) {
    const oldModal = document.getElementById('wishlist-product-detail-modal');
    if (oldModal) oldModal.remove();

    fetch('wishlist-modal.html')
        .then(response => response.text())
        .then(html => {
            const div = document.createElement('div');
            div.innerHTML = html;
            const modal = div.firstChild;
            
            modal.querySelector('img').src = product.image;
            modal.querySelector('img').alt = product.name;
            modal.querySelector('.product-name').textContent = product.name;
            modal.querySelector('.product-material').textContent = product.material || '';
            modal.querySelector('.product-code').textContent = product.code || '';
            modal.querySelector('.product-price').textContent = `${product.currency} ${product.price.toLocaleString(undefined, {minimumFractionDigits:2})}`;
            modal.querySelector('.product-description').textContent = product.description || '';
            modal.querySelector('.color-text').textContent = product.color ? 'Color : ' + product.color : '';

            document.body.appendChild(modal);

            document.getElementById('close-wishlist-product-detail-modal').onclick = function() {
                modal.remove();
            };
            modal.onclick = function(e) {
                if (e.target === modal) modal.remove();
            };
        });
}
