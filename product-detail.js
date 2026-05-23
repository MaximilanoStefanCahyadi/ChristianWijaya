document.addEventListener('DOMContentLoaded', function() {
    const colorSwatches = document.querySelectorAll('.color-swatch');
    const colorLabel = document.querySelector('.color-label');

    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', function() {
            colorSwatches.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
            const colorName = this.getAttribute('title');
            colorLabel.textContent = `Color - ${colorName}`;
        });
    });

    
    document.querySelector('.add-to-cart').addEventListener('click', function() {
        alert('Added to cart!');
    });

    
    document.querySelector('.add-to-wishlist').addEventListener('click', function() {
        alert('Added to wishlist!');
    });

    const wishlistButton = document.querySelector('.add-to-wishlist');
    const productId = 'extra-pocket-l19';
    
    if (window.WISHLIST.has(productId)) {
        wishlistButton.textContent = 'In Wishlist';
        wishlistButton.classList.add('in-wishlist');
    }
});

function toggleWishlist(productId, button) {
    if (window.WISHLIST.has(productId)) {
        window.WISHLIST.remove(productId);
        button.textContent = 'Add to Wishlist';
        button.classList.remove('in-wishlist');
    } else {
        window.WISHLIST.add(productId);
        button.textContent = 'In Wishlist';
        button.classList.add('in-wishlist');
    }
}

const productImages = {
    cognac: {
        main: 'assets/L191.avif',
        detail: 'assets/L1912.avif',
        side: 'assets/L1913.avif',
        close: 'assets/L1914.avif'
    },
    white: {
        main: 'assets/L1921.avif',
        detail: 'assets/L1922.jpg',
        side: 'assets/L1923.jpg',
        close: 'assets/L1924.avif'
    },
    black: {
        main: 'assets/L1931.avif',
        detail: 'assets/1932.avif',
        side: 'assets/L1933.avif',
        close: 'assets/L1934.avif'   
    }
};

function updateProductImages(color) {
    const images = document.querySelectorAll('.product-img');
    const imageSet = productImages[color];
    
    images[0].src = imageSet.main;
    images[1].src = imageSet.detail;
    images[2].src = imageSet.side;
    images[3].src = imageSet.close;
}

document.querySelectorAll('.color-swatch').forEach(swatch => {
    swatch.addEventListener('click', function() {
        const color = this.dataset.color;
        updateProductImages(color);
        
        
        document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
        this.classList.add('active');
        
        
        document.querySelector('.color-label').textContent = `Color - ${this.getAttribute('title')} (TN15)`;
    });
});
