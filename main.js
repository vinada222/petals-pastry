//favicon//
const currentFavicon = document.querySelector("link[rel*='icon']");

if (currentFavicon) {
  currentFavicon.type = 'image/png';
  currentFavicon.href = 'pastel logo.png';
} else {
  const newFavicon = document.createElement('link');
  newFavicon.rel = 'icon';
  newFavicon.type = 'image/png';
  newFavicon.href = 'pastel logo.png';
  document.head.appendChild(newFavicon);
}
document.title = 'Petals n Pastry';

// smooth scrolling for in-page navbar links
const navbarOffset = 110;

document.querySelectorAll('a[href^="#"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarOffset;
            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
    });
});

document.querySelectorAll('a[href*="index.html"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (!href) return;

        if (href === 'index.html' || href === './index.html' || href === '/index.html') {
            e.preventDefault();

            if (window.location.pathname.endsWith('index.html') || window.location.pathname === '/' || window.location.pathname === '') {
                const homeTarget = document.getElementById('home');
                if (homeTarget) {
                    const targetPosition = homeTarget.getBoundingClientRect().top + window.pageYOffset - navbarOffset;
                    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                }
            } else {
                window.location.href = 'index.html#home';
            }
        }
    });
});

// ===== GLOBAL STATE =====
let currentQty = 1;
let currentPrice = 30;
let currentVariant = 'solo (1 pc.)';


// ===== PRODUCT DATABASE (GLOBAL) =====
const productDB = {
    'biscoff': {
        name: "Crunchy Biscoff Cookie",
        shortName: "Crunchy Biscoff",
        kicker: "Artisan Cookie · Solo & Box of 6",
        desc: "A buttery, crisp cookie packed with rich Biscoff spread and crunchy Biscoff crumbles. Perfect as a solo treat or share-worthy box gift.",
        tastingNote: "Pairs naturally with hot black coffee, oat lattes, or an afternoon tea box.",
        images: ["images/biscoff.png", "images/biscoff2.png", "images/biscoff3.png", "images/biscoff4.png"],
        variants: [
            { label: "Solo (1 pc.)", price: 30, servingNote: "Individually sealed" },
            { label: "One Mini Box (6 pcs.)", price: 160, servingNote: "Ribboned gift box" }
        ],
        also: ['sunflowers', 'chips', 'redvelvet']
    },
    'matcha': {
        name: "Matcha Cookie with White Chocolate",
        shortName: "Matcha White Choc",
        kicker: "Artisan Cookie · Solo & Box of 6",
        desc: "A vibrant, earthy cookie featuring premium ceremonial-grade matcha and velvety white chocolate pools. A sophisticated balance of bittersweet notes and buttery softness in every bite.",
        tastingNote: "Store airtight at cool room temperature for up to 4 days.",
        images: ["images/matcha.png", "images/matcha2.png", "images/matcha3.png", "images/matcha4.png"],
        variants: [
            { label: "Solo (1 pc.)", price: 30, servingNote: "Individually sealed" },
            { label: "One Mini Box (6 pcs.)", price: 160, servingNote: "Ribboned gift box" }
        ],
        also: ['orchids', 'biscoff', 'tulips']
    },
    'chips': {
        name: "Chocolate Chip Cookie",
        shortName: "Chocolate Chip",
        kicker: "Artisan Cookie · Solo & Box of 6",
        desc: "A timeless classic featuring a golden, buttery base loaded with melty semi-sweet chocolate chunks and a hint of sea salt. Perfectly crisp edges with a soft, chewy center that feels like home.",
        tastingNote: "Warm for 15 seconds before serving for melty semi-sweet chocolate pools.",
        images: ["images/chips.png", "images/chip2.png", "images/chip3.png", "images/chip4.png"],
        variants: [
            { label: "Solo (1 pc.)", price: 30, servingNote: "Individually sealed" },
            { label: "One Mini Box (6 pcs.)", price: 160, servingNote: "Ribboned gift box" }
        ],
        also: ['roses', 'biscoff', 'matcha']
    },
    'smores': {
        name: "S'mores Cookie",
        shortName: "S'mores",
        kicker: "Artisan Cookie · Solo & Box of 6",
        desc: "Gooey marshmallow and rich chocolate baked into a thick, campfire-inspired brown-butter cookie with golden graham crunch.",
        tastingNote: "Best enjoyed slightly warm for a soft, toasted marshmallow center.",
        images: ["images/smores.png", "images/s'mores2.png", "images/s'mores3.png", "images/s'mores4.png"],
        variants: [
            { label: "Solo (1 pc.)", price: 30, servingNote: "Individually sealed" },
            { label: "One Mini Box (6 pcs.)", price: 160, servingNote: "Ribboned gift box" }
        ],
        also: ['sunflowers', 'chips', 'redvelvet']
    },
    'redvelvet': {
        name: "Red Velvet Cookie",
        shortName: "Red Velvet",
        kicker: "Artisan Cookie · Solo & Box of 6",
        desc: "A decadent, deep-red cocoa base swirled with creamy white chocolate chips and a hint of tangy sweetness. Velvety smooth and strikingly bold.",
        tastingNote: "A popular pairing with roses for anniversaries, birthdays, and thank-you gifts.",
        images: ["images/RedVelvet.png", "images/redvelvet2.png", "images/redvelvet3.png", "images/redvelvet4.png"],
        variants: [
            { label: "Solo (1 pc.)", price: 30, servingNote: "Individually sealed" },
            { label: "One Mini Box (6 pcs.)", price: 160, servingNote: "Ribboned gift box" }
        ],
        also: ['roses', 'smores', 'chips']
    },
    'roses': {
        name: "Roses",
        shortName: "Roses",
        kicker: "Fresh Florals · Stem & Bouquet",
        desc: "Elegant, hand-picked roses with velvety petals and a delicate fragrance. The perfect floral companion to our sweet treats, available as a single stem or a stunning boxed set.",
        tastingNote: "Trim stems diagonally by 1 cm and refresh cool water every two days.",
        images: ["images/roses.png", "images/rose2.png", "images/rose3.png", "images/rose4.png"],
        variants: [
            { label: "Single Stem", price: 50, servingNote: "Kraft sleeve wrap" },
            { label: "Bouquet (12 pcs.)", price: 500, servingNote: "Full ribboned wrap" }
        ],
        also: ['redvelvet', 'chips', 'tulips']
    },
    'sunflowers': {
        name: "Sunflowers",
        shortName: "Sunflowers",
        kicker: "Fresh Florals · Stem & Bouquet",
        desc: "Bright, sun-drenched blooms with velvet-soft petals and striking dark centers. A bold statement as a single stem or a share-worthy gift box.",
        tastingNote: "Place in bright indirect light with fresh water filled halfway up the vase.",
        images: ["images/sunflowers.png", "images/sunflower2.png", "images/sunflower3.png", "images/sunflower4.png"],
        variants: [
            { label: "Single Stem", price: 100, servingNote: "Kraft sleeve wrap" },
            { label: "Bouquet (6 pcs.)", price: 550, servingNote: "Full ribboned wrap" }
        ],
        also: ['biscoff', 'smores', 'roses']
    },
    'tulips': {
        name: "Tulips",
        shortName: "Tulips",
        kicker: "Fresh Florals · Stem & Bouquet",
        desc: "Elegant, silk-soft tulips with vibrant, bell-shaped petals and fresh green stems. A graceful solo choice or a share-worthy addition to any gift box.",
        tastingNote: "Tulips continue to lean toward natural light; rotate vase daily for even posture.",
        images: ["images/tulips.png", "images/tulip2.png", "images/tulip3.png", "images/tulip4.png"],
        variants: [
            { label: "Single Stem", price: 70, servingNote: "Kraft sleeve wrap" },
            { label: "Bouquet (10 pcs.)", price: 600, servingNote: "Full ribboned wrap" }
        ],
        also: ['matcha', 'roses', 'orchids']
    },
    'orchids': {
        name: "Orchids",
        shortName: "Orchids",
        kicker: "Fresh Florals · Stem & Bouquet",
        desc: "Exotic and graceful, our orchids feature delicate, architectural blooms and a long-lasting, sophisticated charm. A stunning choice as a high-end solo stem or an impressive gift box.",
        tastingNote: "Mist lightly and keep away from direct midday heat for extended bloom life.",
        images: ["images/orchids.png", "images/orchids2.png", "images/orchids3.png", "images/orchids4.png"],
        variants: [
            { label: "Single Stem", price: 180, servingNote: "Linen sleeve wrap" },
            { label: "Bouquet (5 pcs.)", price: 800, servingNote: "Atelier presentation" }
        ],
        also: ['matcha', 'redvelvet', 'tulips']
    }
};

const productMeta = {
    'biscoff':    { img: "images/biscoff.png",    label: "Crunchy Biscoff" },
    'matcha':     { img: "images/matcha.png",     label: "Matcha White Choc" },
    'chips':      { img: "images/chips.png",       label: "Chocolate Chip" },
    'smores':     { img: "images/smores.png",      label: "S'mores" },
    'redvelvet':  { img: "images/RedVelvet.png",   label: "Red Velvet" },
    'roses':      { img: "images/roses.png",       label: "Roses" },
    'sunflowers': { img: "images/sunflowers.png",  label: "Sunflowers" },
    'tulips':     { img: "images/tulips.png",      label: "Tulips" },
    'orchids':    { img: "images/orchids.png",     label: "Orchids" }
};




// search products list (global)
const searchProducts = [
    { name: "Crunchy Biscoff Cookie",             price: "₱160.00", img: "images/biscoff.png",    href: "selection.html?id=biscoff",    category: "cookies" },
    { name: "Matcha Cookie with White Chocolate", price: "₱160.00", img: "images/matcha.png",     href: "selection.html?id=matcha",     category: "cookies" },
    { name: "Chocolate Chip Cookie",              price: "₱160.00", img: "images/chips.png",      href: "selection.html?id=chips",      category: "cookies" },
    { name: "Red Velvet Cookie",                  price: "₱160.00", img: "images/RedVelvet.png",  href: "selection.html?id=redvelvet",  category: "cookies" },
    { name: "S'mores Cookie",                     price: "₱160.00", img: "images/smores.png",     href: "selection.html?id=smores",     category: "cookies" },
    { name: "Roses",                              price: "₱50.00",  img: "images/roses.png",      href: "selection.html?id=roses",      category: "flowers" },
    { name: "Sunflowers",                         price: "₱100.00", img: "images/sunflowers.png", href: "selection.html?id=sunflowers", category: "flowers" },
    { name: "Tulips",                             price: "₱70.00",  img: "images/tulips.png",     href: "selection.html?id=tulips",     category: "flowers" },
    { name: "Orchids",                            price: "₱180.00", img: "images/orchids.png",    href: "selection.html?id=orchids",    category: "flowers" },
];


// ===== CART STORAGE =====
function getCart() {
    const cart = JSON.parse(localStorage.getItem('pnp-cart') || '[]');

    // Keep older cart entries in sync with the canonical product image path.
    let wasUpdated = false;
    cart.forEach(function(item) {
        if (item.name === productDB.redvelvet.name && item.img !== productDB.redvelvet.images[0]) {
            item.img = productDB.redvelvet.images[0];
            wasUpdated = true;
        }
    });

    if (wasUpdated) saveCart(cart);
    return cart;
}

function saveCart(cart) {
    localStorage.setItem('pnp-cart', JSON.stringify(cart));
}


// ===== SELECTION PAGE =====
function changeQty(change) {
    currentQty = Math.max(1, currentQty + change);
    document.getElementById('qty-num').textContent = currentQty;
}

function setVariant(btn, price, variant) {
    document.querySelectorAll('.variant-btn').forEach(function(b) {
        b.classList.remove('active');
    });
    btn.classList.add('active');
    currentPrice = price;
    currentVariant = variant;

    const priceDisplay = document.getElementById('price-display');
    if (priceDisplay) {
        priceDisplay.textContent = 'PHP ' + price.toFixed(2);
    }

    const addToCartBtn = document.getElementById('add-to-cart-btn');
    if (addToCartBtn) {
        addToCartBtn.disabled = false;
        addToCartBtn.style.cursor = 'pointer';
        addToCartBtn.style.opacity = '1';
    }
}

function setThumb(img) {
    document.querySelectorAll('.thumb').forEach(function(t) {
        t.classList.remove('active');
    });
    img.classList.add('active');
    document.getElementById('main-product-img').src = img.src;
}

function addToCart() {
    const productTitle = document.getElementById('product-title').textContent;
    const productId = new URLSearchParams(window.location.search).get('id');
    const product = productDB[productId];
    const productImg = product
        ? product.images[0]
        : document.getElementById('main-product-img').getAttribute('src');
    const cart = getCart();

    const existing = cart.find(function(item) {
        return item.name === productTitle && item.variant === currentVariant;
    });

    if (existing) {
        existing.qty += currentQty;
        existing.img = productImg;
    } else {
        cart.push({
            id: Date.now(),
            name: productTitle,
            variant: currentVariant,
            price: currentPrice,
            qty: currentQty,
            img: productImg
        });
    }

    saveCart(cart);
    updateCartCount();
}


// ===== DYNAMIC SELECTION PAGE =====
function initSelectionPage() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (!id || !productDB[id]) return;

    const product = productDB[id];

    currentPrice = product.variants[0].price;
    currentVariant = product.variants[0].label;

    const title = document.getElementById('product-title');
    if (title) title.textContent = product.name;

    const desc = document.getElementById('product-desc');
    if (desc) desc.textContent = product.desc;

    const priceDisplay = document.getElementById('price-display');
    if (priceDisplay) {
        const min = product.variants[0].price;
        const max = product.variants[product.variants.length - 1].price;
        priceDisplay.textContent = min === max
            ? 'PHP ' + min.toFixed(2)
            : 'PHP ' + min.toFixed(2) + ' - PHP ' + max.toFixed(2);
    }

    const mainImg = document.getElementById('main-product-img');
    if (mainImg) {
        mainImg.src = product.images[0];
        mainImg.alt = product.name;
    }

    const thumbContainer = document.getElementById('product-reco');
    if (thumbContainer) {
        thumbContainer.innerHTML = product.images.map(function(src, i) {
            return '<img src="' + src + '" class="thumb ' + (i === 0 ? 'active' : '') + '" onclick="setThumb(this)">';
        }).join('');
    }

    const variantRow = document.getElementById('variant-row');
    if (variantRow) {
        variantRow.innerHTML = product.variants.map(function(v, i) {
            return '<button class="variant-btn ' + (i === 0 ? 'active' : '') + '" onclick="setVariant(this, ' + v.price + ', \'' + v.label + '\')">' + v.label + '</button>';
        }).join('');
    }

    const addBtn = document.getElementById('add-to-cart-btn');
    if (addBtn) {
        addBtn.disabled = false;
        addBtn.style.cursor = 'pointer';
        addBtn.style.opacity = '1';
    }

    const alsoGrid = document.getElementById('also-grid');
    if (alsoGrid && product.also) {
    alsoGrid.innerHTML = product.also.map(function(pid) {
        const meta = productMeta[pid];
        const alsoProduct = productDB[pid]; 
        if (!meta) return '';
        return '<a href="selection.html?id=' + pid + '">' +
            '<div class="also-card">' +
            '<img src="' + meta.img + '" alt="' + meta.label + '">' +
            '<div class="product-info">' +
            '<div class="also-price">₱' + alsoProduct.variants[alsoProduct.variants.length -1].price.toFixed(2) + '</div>' + 
            '<div class="also-name">' + meta.label + '</div>' +
            '</div></div></a>';
    }).join('');
}
    document.title = product.name + ' | Petals n Pastry';
}

// ===== CART COUNT BADGE =====
function updateCartCount() {
    const cart = getCart();
    const total = cart.reduce(function(sum, item) {
        return sum + item.qty;
    }, 0);

    const navBagCount = document.getElementById('nav-bag-count');
    if (navBagCount) {
        navBagCount.textContent = String(total);
    }

    const cartIcons = Array.from(document.querySelectorAll('a[href="cart.html"], a[href="./cart.html"], a[href="/cart.html"]')).filter(function(el) {
        return el.id !== 'nav-bag-btn';
    });

    cartIcons.forEach(function(cartIcon) {
        let badge = cartIcon.querySelector('.cart-count-badge');
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'cart-count-badge';
            badge.style.cssText = `
                position: absolute;
                top: -6px;
                right: -8px;
                background: #3a3a3a;
                color: #fff;
                font-size: 10px;
                font-family: 'Lexend', sans-serif;
                width: 16px;
                height: 16px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                pointer-events: none;
            `;
            cartIcon.style.position = 'relative';
            cartIcon.appendChild(badge);
        }

        badge.textContent = total;
        badge.style.display = total === 0 ? 'none' : 'flex';
    });

    document.querySelectorAll('.cart-count-badge').forEach(function(badge) {
        const parentLink = badge.closest('a[href="cart.html"], a[href="./cart.html"], a[href="/cart.html"]');
        if (!parentLink || parentLink.id === 'nav-bag-btn') {
            badge.remove();
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const siteMenuBtn = document.getElementById('site-menu-btn');
    const siteMobileNav = document.getElementById('site-mobile-nav');
    if (siteMenuBtn && siteMobileNav) {
        siteMenuBtn.addEventListener('click', function() {
            const isOpen = siteMobileNav.classList.toggle('open');
            siteMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            siteMenuBtn.innerHTML = isOpen
                ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
                : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>';
        });
        siteMobileNav.querySelectorAll('a').forEach(function(link) {
            link.addEventListener('click', function() {
                siteMobileNav.classList.remove('open');
                siteMenuBtn.setAttribute('aria-expanded', 'false');
                siteMenuBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>';
            });
        });
    }
});


// ===== CART PAGE =====
function changeCartQty(id, change) {
    const cart = getCart();
    const item = cart.find(function(i) { return i.id === id; });
    if (item) {
        const newQty = item.qty + change;
        if (newQty <= 0) {
            removeFromCart(id);
        } else {
            item.qty = newQty;
            saveCart(cart);
            renderCart();
            updateCartCount();
        }
    }
}

function removeFromCart(id) {
    const cart = getCart().filter(function(i) { return i.id !== Number(id); });
    saveCart(cart);
    renderCart();
    updateCartCount();
}

function updateTotals(orderTotal) {
    const rows = document.querySelectorAll('.shipping-row span:last-child');
    if (rows.length >= 3) {
        rows[0].textContent = 'PHP ' + orderTotal.toFixed(2);
        rows[1].textContent = 'FREE';
        rows[2].textContent = 'PHP ' + orderTotal.toFixed(2);
    }
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items-container');
    if (!cartItemsContainer) return;

    const cart = getCart();
    const notice = document.querySelector('.notice');
    const ordersHeader = document.querySelector('.orders');
    const itemCountEl = document.getElementById('cart-item-count');
    const totalQty = cart.reduce(function(sum, item) { return sum + item.qty; }, 0);

    if (itemCountEl) {
        itemCountEl.textContent = totalQty === 1 ? '1 item' : totalQty + ' items';
    }

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        if (notice) notice.style.display = 'block';
        if (ordersHeader) ordersHeader.style.display = 'none';
        updateTotals(0);
        return;
    }

    if (notice) notice.style.display = 'none';
    if (ordersHeader) ordersHeader.style.display = 'grid';

    let orderTotal = 0;

    cart.forEach(function(item) {
        const itemTotal = item.price * item.qty;
        orderTotal += itemTotal;

        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <div class="cart-item-product">
                <img src="${item.img}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-meta">
                    <p class="cart-item-name">${item.name}</p>
                    <p class="cart-item-variant">${item.variant}</p>
                </div>
            </div>
            <div class="cart-qty-control" data-label="Quantity">
                <button type="button" class="cart-qty-btn" onclick="changeCartQty(${item.id}, -1)" aria-label="Decrease quantity">−</button>
                <span class="cart-qty-val">${item.qty}</span>
                <button type="button" class="cart-qty-btn" onclick="changeCartQty(${item.id}, 1)" aria-label="Increase quantity">+</button>
            </div>
            <p class="cart-item-price" data-label="Price">PHP ${itemTotal.toFixed(2)}</p>
            <button type="button" class="cart-remove-btn" onclick="removeFromCart(${item.id})" aria-label="Remove item"><i class="fa-solid fa-trash"></i></button>
        `;
        cartItemsContainer.appendChild(div);
    });

    updateTotals(orderTotal);
}


// ===== PROFILE =====
function initProfile() {
    const profileSection = document.getElementById('profile-info');
    if (!profileSection) return;

    const currentUser = JSON.parse(localStorage.getItem('pnp-currentUser'));
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }

    const title = document.getElementById('profile-title');
    if (title) title.innerText = currentUser.fname.toUpperCase() + "'S ACCOUNT";

    const emailSub = document.getElementById('profile-email-sub');
    if (emailSub && currentUser.email) {
        emailSub.textContent = currentUser.email;
    }

    const orderRows = document.getElementById('order-rows') || document.getElementById('order-history-section');
    const countLabel = document.getElementById('order-count-label');
    const notice = document.querySelector('.notice-1');
    const orders = currentUser.orderHistory || [];

    if (countLabel) {
        countLabel.textContent = orders.length === 1 ? '1 order' : orders.length + ' orders';
    }

    if (orders.length > 0) {
        if (notice) notice.style.display = 'none';
        orders.forEach(function(order) {
            const row = document.createElement('div');
            row.className = 'order-table-row';
            row.innerHTML = `
                <span data-label="Date">${order.date}</span>
                <span class="order-num-cell" data-label="Order #">${order.orderNum}</span>
                <span data-label="Total">PHP ${order.total.toFixed(2)}</span>
                <span class="order-status-text" data-label="Status">${order.status}</span>
            `;
            orderRows.appendChild(row);
        });
    }
}


// ===== CART USER INFO =====
function renderCartUserInfo() {
    const userInfoContainer = document.getElementById('cart-user-details');
    if (!userInfoContainer) return;

    const currentUser = JSON.parse(localStorage.getItem('pnp-currentUser'));
    if (currentUser) {
        userInfoContainer.innerHTML = `
            <div class="cart-user-box">
                <div class="cart-user-row"><span class="cart-user-label">Name:</span> <span>${currentUser.fname} ${currentUser.lname}</span></div>
                <div class="cart-user-row"><span class="cart-user-label">Email:</span> <span>${currentUser.email}</span></div>
            </div>
        `;
    } else {
        userInfoContainer.innerHTML = `<div class="cart-user-box cart-user-prompt">Please <a href="login.html">login</a> to see details.</div>`;
    }
}


// ===== CHECKOUT =====
function showCheckoutMessage(text, isError) {
    if (isError === undefined) isError = true;
    const msgArea = document.getElementById('checkout-message');
    if (!msgArea) return;
    msgArea.textContent = text;
    msgArea.style.color = isError ? '#e63946' : '#2a9d8f';
    setTimeout(function() { msgArea.textContent = ''; }, 4000);
}

window.processCheckout = function() {
    const currentUser = JSON.parse(localStorage.getItem('pnp-currentUser'));
    const cart = JSON.parse(localStorage.getItem('pnp-cart') || '[]');

    if (!currentUser) {
        showCheckoutMessage('Please log in first!');
        setTimeout(function() { window.location.href = 'login.html'; }, 1500);
        return;
    }

    if (cart.length === 0) {
        showCheckoutMessage('Your cart is empty!');
        return;
    }

    const orderTotal = cart.reduce(function(sum, item) {
        return sum + (item.price * item.qty);
    }, 0);

    const newOrder = {
        date: new Date().toLocaleDateString(),
        orderNum: 'PasTels-' + Math.floor(1000 + Math.random() * 9000),
        total: orderTotal,
        status: 'Processing'
    };

    const users = JSON.parse(localStorage.getItem('pnp-users') || '[]');
    const userIndex = users.findIndex(function(u) { return u.email === currentUser.email; });

    if (userIndex !== -1) {
        if (!users[userIndex].orderHistory) users[userIndex].orderHistory = [];
        users[userIndex].orderHistory.push(newOrder);
        localStorage.setItem('pnp-users', JSON.stringify(users));
        localStorage.setItem('pnp-currentUser', JSON.stringify(users[userIndex]));
    }

    localStorage.removeItem('pnp-cart');
    showCheckoutMessage('Order recorded! Redirecting...', false);
    setTimeout(function() { window.location.href = 'profile.html'; }, 1500);
};


// ===== LOGOUT =====
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('pnp-currentUser');
        window.location.href = 'login.html';
    });
}


// ===== REGISTER =====
const registerBtn = document.querySelector('#login #sign-in');
if (registerBtn && document.getElementById('input-fname')) {
    const birthdayInput = document.getElementById('input-bday');
    if (birthdayInput) {
        birthdayInput.max = new Date().toISOString().split('T')[0];
        birthdayInput.addEventListener('click', function() {
            if (typeof this.showPicker === 'function') {
                try { this.showPicker(); } catch (_) {}
            }
        });
    }

    registerBtn.addEventListener('click', function() {
        const fname = document.getElementById('input-fname').value;
        const lname = document.getElementById('input-lname').value;
        const email = document.getElementById('login-email').value;
        const birthday = document.getElementById('input-bday').value;
        const password = document.getElementById('input-pw').value;
        const confirmPw = document.getElementById('input-confirm-pw').value;
        const shortPasswordMessage = document.getElementById('pw-too-short');

        if (!fname || !email || !password) {
            document.getElementById('create-error').style.display = 'block';
            return;
        }
        if (password.length < 12 || confirmPw.length < 12) {
            if (shortPasswordMessage) shortPasswordMessage.style.display = 'block';
            return;
        }
        if (password !== confirmPw) {
            document.getElementById('pw-unmatched').style.display = 'block';
            return;
        }

        const users = JSON.parse(localStorage.getItem('pnp-users') || '[]');
        if (users.find(function(u) { return u.email === email; })) {
            document.getElementById('alr-existed').style.display = 'block';
            return;
        }

        users.push({ fname: fname, lname: lname, email: email, birthday: birthday, password: password, orderHistory: [] });
        localStorage.setItem('pnp-users', JSON.stringify(users));
        document.getElementById('madeAcc-success').style.display = 'block';
        setTimeout(function() { window.location.href = 'login.html'; }, 1500);
    });
}


// ===== LOGIN =====
const loginBtn = document.querySelector('#login #sign-in');
if (loginBtn && document.getElementById('login-email') && !document.getElementById('input-fname')) {
    loginBtn.addEventListener('click', function() {
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value.trim();

        if (!email || !password) {
            document.getElementById('login-error').style.display = 'block';
            return;
        }
        if (password.length < 12) {
            document.getElementById('login-error').textContent = 'Password must be at least 12 characters';
            document.getElementById('login-error').style.display = 'block';
            return;
        }

        const users = JSON.parse(localStorage.getItem('pnp-users') || '[]');
        const user = users.find(function(u) { return u.email === email && u.password === password; });

        if (user) {
            localStorage.setItem('pnp-currentUser', JSON.stringify(user));
            window.location.href = 'index.html';
        } else {
            document.getElementById('login-error').style.display = 'block';
        }
    });
}


// ===== SMOOTH SCROLL =====
window.addEventListener('load', function() {
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
});


// ===== CONTACT FORM =====
document.querySelector('.contact-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const inputs = this.querySelectorAll('input, textarea');
    const messages = JSON.parse(localStorage.getItem('pnp-messages') || '[]');
    messages.push({
        date: new Date().toLocaleDateString(),
        name: inputs[0].value,
        phone: inputs[1].value,
        message: inputs[2].value
    });
    localStorage.setItem('pnp-messages', JSON.stringify(messages));
    this.reset();
    const success = document.getElementById('contact-success');
    if (success) {
        success.style.display = 'block';
        setTimeout(function() { success.style.display = 'none'; }, 3000);
    }
});


// ===== SINGLE DOMContentLoaded =====
document.addEventListener('DOMContentLoaded', function() {
    initSelectionPage();
    updateCartCount();
    renderCart();
    initProfile();
    renderCartUserInfo();

    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) checkoutBtn.onclick = window.processCheckout;

    // SEARCH
    const searchBtn = document.getElementById('search-btn');
    const searchInline = document.getElementById('search-inline');
    const closeSearch = document.getElementById('close-search');
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    if (searchBtn) {
        searchBtn.addEventListener('click', function(e) {
            e.preventDefault();
            searchInline.classList.add('open');
            searchBtn.style.display = 'none';
            searchInput.focus();
        });
    }

    if (closeSearch) {
        closeSearch.addEventListener('click', function() {
            searchInline.classList.remove('open');
            searchBtn.style.display = 'block';
            searchInput.value = '';
            if (searchResults) {
                searchResults.classList.remove('open');
                searchResults.innerHTML = '';
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const query = searchInput.value.trim().toLowerCase();
            if (query === '') {
                if (searchResults) {
                    searchResults.classList.remove('open');
                    searchResults.innerHTML = '';
                }
                return;
            }

            const filtered = searchProducts.filter(function(product) {
                return product.name.toLowerCase().includes(query) || product.category.includes(query);
            });

            if (searchResults) {
                searchResults.innerHTML = filtered.length === 0
                    ? '<p class="no-results">No results found.</p>'
                    : filtered.map(function(p) {
                        return `<a href="${p.href}" class="search-result-item">
                            <img src="${p.img}" alt="${p.name}">
                            <div class="result-info">
                                <span class="result-name">${p.name}</span>
                                <span class="result-price">${p.price}</span>
                            </div>
                        </a>`;
                    }).join('');
                searchResults.classList.add('open');
            }
        });
    }

    document.addEventListener('click', function(e) {
        if (searchResults && !e.target.closest('#navbar')) {
            searchResults.classList.remove('open');
        }
    });

    // CHANGE PASSWORD MODAL
    const openBtn = document.getElementById('change-password-btn');
    const closeBtn = document.getElementById('close-modal');
    const modal = document.getElementById('change-password-modal');

    if (openBtn && closeBtn && modal) {
        openBtn.addEventListener('click', function(e) {
            e.preventDefault();
            modal.classList.add('active');
        });
        closeBtn.addEventListener('click', function() {
            modal.classList.remove('active');
        });
        modal.addEventListener('click', function(e) {
            if (e.target === modal) modal.classList.remove('active');
        });
    }
});

// ===== MOBILE HAMBURGER MENU =====
document.addEventListener('DOMContentLoaded', function() {
  // hamburger
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const drawer = document.getElementById('mobile-drawer');
  const overlay = document.getElementById('mobile-drawer-overlay');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');

  function openDrawer() { if (drawer) drawer.classList.add('open'); if (overlay) overlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function closeDrawer() { if (drawer) drawer.classList.remove('open'); if (overlay) overlay.classList.remove('open'); document.body.style.overflow = ''; }

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);
  document.querySelectorAll('#drawer-links a').forEach(function(link) { link.addEventListener('click', closeDrawer); });

  // mobile search
  const mobileSearchBtn = document.getElementById('mobile-search-btn');
  const mobileSearchBar = document.getElementById('mobile-search-bar');
  const mobileSearchInput = document.getElementById('mobile-search-input');
  const mobileSearchClose = document.getElementById('mobile-search-close');
  const mobileResults = document.getElementById('mobile-search-results');

  if (mobileSearchBtn) {
    mobileSearchBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const isOpen = mobileSearchBar && mobileSearchBar.classList.contains('open');
      if (mobileSearchBar) {
        mobileSearchBar.classList.toggle('open', !isOpen);
      }
      if (!isOpen && mobileSearchInput) {
        mobileSearchInput.focus();
      }
      if (!isOpen && mobileResults) {
        mobileResults.classList.remove('open');
        mobileResults.innerHTML = '';
      }
    });
  }

  if (mobileSearchClose) {
    mobileSearchClose.addEventListener('click', function() {
      if (mobileSearchBar) mobileSearchBar.classList.remove('open');
      if (mobileSearchInput) mobileSearchInput.value = '';
      if (mobileResults) { mobileResults.classList.remove('open'); mobileResults.innerHTML = ''; }
    });
  }

  if (mobileSearchInput) {
    mobileSearchInput.addEventListener('input', function() {
      const query = mobileSearchInput.value.trim().toLowerCase();
      if (!mobileResults) return;
      if (query === '') { mobileResults.classList.remove('open'); mobileResults.innerHTML = ''; return; }
      const filtered = searchProducts.filter(function(p) { return p.name.toLowerCase().includes(query) || p.category.includes(query); });
      mobileResults.innerHTML = filtered.length === 0
        ? '<p class="no-results">No results found.</p>'
        : filtered.map(function(p) {
            return `<a href="${p.href}" class="search-result-item"><img src="${p.img}" alt="${p.name}"><div class="result-info"><span class="result-name">${p.name}</span><span class="result-price">${p.price}</span></div></a>`;
          }).join('');
      mobileResults.classList.add('open');
    });
  }
});

// forgot password
const forgotBtn = document.getElementById('forgot-pw-btn');
const forgotModal = document.getElementById('forgot-modal');
const resetCancel = document.getElementById('reset-cancel');
const resetSubmit = document.getElementById('reset-submit');

if (forgotBtn && forgotModal) {
  forgotBtn.addEventListener('click', function(e) {
    e.preventDefault();
    forgotModal.style.display = 'flex';
  });

  resetCancel.addEventListener('click', function() {
    forgotModal.style.display = 'none';
    document.getElementById('reset-email').value = '';
    document.getElementById('reset-new-pw').value = '';
    document.getElementById('reset-error').style.display = 'none';
    document.getElementById('reset-success').style.display = 'none';
  });

  resetSubmit.addEventListener('click', function() {
    const email = document.getElementById('reset-email').value.trim();
    const newPw = document.getElementById('reset-new-pw').value.trim();
    const resetError = document.getElementById('reset-error');
    const resetSuccess = document.getElementById('reset-success');

    if (!email || !newPw) { resetError.style.display = 'block'; return; }

    const users = JSON.parse(localStorage.getItem('pnp-users') || '[]');
    const userIndex = users.findIndex(function(u) { return u.email === email; });

    if (userIndex === -1) {
      resetError.style.display = 'block';
      return;
    }

    users[userIndex].password = newPw;
    localStorage.setItem('pnp-users', JSON.stringify(users));
    resetError.style.display = 'none';
    resetSuccess.style.display = 'block';
    setTimeout(function() {
      forgotModal.style.display = 'none';
      document.getElementById('reset-email').value = '';
      document.getElementById('reset-new-pw').value = '';
      resetSuccess.style.display = 'none';
    }, 2000);
  });
}

// ===== HOME CATALOG FILTER, SEARCH, SORT & PRODUCT MODAL WINDOW =====
document.addEventListener('DOMContentLoaded', function() {
  const catalogTabs = document.querySelectorAll('.catalog-tab');
  const catalogSearch = document.getElementById('catalog-search');
  const catalogSearchClear = document.getElementById('catalog-search-clear');
  const catalogSort = document.getElementById('catalog-sort');
  const catalogEmpty = document.getElementById('catalog-empty');
  const catalogEmptyText = document.getElementById('catalog-empty-text');
  const catalogResetBtn = document.getElementById('catalog-reset-btn');
  const pastriesSection = document.getElementById('pastries-section');
  const flowersSection = document.getElementById('flowers-section');
  const pastryRow = document.querySelector('#pastries-section .pastry-row');
  const flowerRow = document.querySelector('#flowers-section .flower-row');

  let activeCat = 'all';

  function sortCards(container, sortMode) {
    if (!container) return;
    const cards = Array.from(container.querySelectorAll('a[data-product-id]'));
    cards.sort(function(a, b) {
      if (sortMode === 'price-asc') {
        return Number(a.dataset.minPrice) - Number(b.dataset.minPrice);
      }
      if (sortMode === 'price-desc') {
        return Number(b.dataset.maxPrice) - Number(a.dataset.maxPrice);
      }
      return Number(a.dataset.order) - Number(b.dataset.order);
    });
    cards.forEach(function(card) {
      container.appendChild(card);
    });
  }

  function applyCatalogFilters() {
    if (!pastriesSection || !flowersSection) return;
    const query = (catalogSearch ? catalogSearch.value : '').trim().toLowerCase();
    const sortMode = catalogSort ? catalogSort.value : 'featured';

    if (catalogSearchClear) {
      catalogSearchClear.style.display = query ? 'block' : 'none';
    }

    sortCards(pastryRow, sortMode);
    sortCards(flowerRow, sortMode);

    let visiblePastries = 0;
    let visibleFlowers = 0;

    document.querySelectorAll('#menu-products a[data-product-id]').forEach(function(card) {
      const cat = card.dataset.category || '';
      const name = (card.dataset.name || '').toLowerCase();
      const pid = card.dataset.productId || '';
      const product = productDB[pid];
      const desc = product ? product.desc.toLowerCase() : '';

      const catOk = activeCat === 'all' || cat === activeCat;
      const searchOk = !query || name.includes(query) || desc.includes(query) || cat.includes(query);
      const show = catOk && searchOk;

      card.style.display = show ? '' : 'none';
      if (show) {
        if (cat === 'cookies') visiblePastries++;
        if (cat === 'flowers') visibleFlowers++;
      }
    });

    pastriesSection.style.display = visiblePastries > 0 ? '' : 'none';
    flowersSection.style.display = visibleFlowers > 0 ? '' : 'none';

    if (catalogEmpty) {
      if (visiblePastries + visibleFlowers === 0) {
        if (catalogEmptyText) {
          catalogEmptyText.textContent = query
            ? 'No treats or blooms matched "' + catalogSearch.value.trim() + '".'
            : 'No offerings found in this category.';
        }
        catalogEmpty.style.display = 'block';
      } else {
        catalogEmpty.style.display = 'none';
      }
    }
  }

  catalogTabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      activeCat = tab.dataset.category || 'all';
      catalogTabs.forEach(function(t) {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      applyCatalogFilters();
    });
  });

  if (catalogSearch) {
    catalogSearch.addEventListener('input', applyCatalogFilters);
  }
  if (catalogSearchClear) {
    catalogSearchClear.addEventListener('click', function() {
      catalogSearch.value = '';
      applyCatalogFilters();
      catalogSearch.focus();
    });
  }
  if (catalogSort) {
    catalogSort.addEventListener('change', applyCatalogFilters);
  }
  if (catalogResetBtn) {
    catalogResetBtn.addEventListener('click', function() {
      activeCat = 'all';
      if (catalogSearch) catalogSearch.value = '';
      if (catalogSort) catalogSort.value = 'featured';
      catalogTabs.forEach(function(t) {
        const isAll = t.dataset.category === 'all';
        t.classList.toggle('active', isAll);
        t.setAttribute('aria-selected', isAll ? 'true' : 'false');
      });
      applyCatalogFilters();
    });
  }

  // ===== PRODUCT MODAL WINDOW =====
  const modalOverlay = document.getElementById('product-modal-overlay');
  if (!modalOverlay) return;

  const pmClose = document.getElementById('pm-close');
  const pmMainImg = document.getElementById('pm-main-img');
  const pmThumbs = document.getElementById('pm-thumbs');
  const pmKicker = document.getElementById('pm-kicker');
  const pmTitle = document.getElementById('pm-title');
  const pmPrice = document.getElementById('pm-price');
  const pmDesc = document.getElementById('pm-desc');
  const pmNote = document.getElementById('pm-note');
  const pmVariants = document.getElementById('pm-variants');
  const pmQtyMinus = document.getElementById('pm-qty-minus');
  const pmQtyPlus = document.getElementById('pm-qty-plus');
  const pmQtyNum = document.getElementById('pm-qty-num');
  const pmAddBtn = document.getElementById('pm-add-btn');
  const pmFeedback = document.getElementById('pm-feedback');
  const pmFeedbackText = document.getElementById('pm-feedback-text');
  const pmAlsoGrid = document.getElementById('pm-also-grid');

  let modalProductId = null;
  let modalVariantIdx = 0;
  let modalQty = 1;

  function renderModalPrice() {
    const product = productDB[modalProductId];
    if (!product) return;
    const variant = product.variants[modalVariantIdx] || product.variants[0];
    const total = (variant.price * modalQty).toFixed(2);
    if (modalQty > 1) {
      pmPrice.innerHTML = '₱' + total + '<span class="pm-price-each">(₱' + variant.price.toFixed(2) + ' each)</span>';
    } else {
      pmPrice.textContent = '₱' + total;
    }
  }

  window.openProductModal = function(pid) {
    const product = productDB[pid];
    if (!product) return;
    modalProductId = pid;
    modalVariantIdx = 0;
    modalQty = 1;

    if (pmKicker) pmKicker.textContent = product.kicker || '';
    pmTitle.textContent = product.name;
    pmDesc.textContent = product.desc;
    if (pmNote) {
      pmNote.innerHTML = '<strong>Atelier Note: </strong>' + (product.tastingNote || '');
    }
    pmQtyNum.textContent = '1';
    if (pmFeedback) pmFeedback.style.display = 'none';

    pmMainImg.src = product.images[0];
    pmMainImg.alt = product.name;

    pmThumbs.innerHTML = product.images.map(function(src, i) {
      return '<img src="' + src + '" alt="' + product.name + ' view ' + (i + 1) + '" class="pm-thumb ' + (i === 0 ? 'active' : '') + '" data-img-src="' + src + '">';
    }).join('');

    pmThumbs.querySelectorAll('.pm-thumb').forEach(function(thumb) {
      thumb.addEventListener('click', function() {
        pmThumbs.querySelectorAll('.pm-thumb').forEach(function(t) { t.classList.remove('active'); });
        thumb.classList.add('active');
        pmMainImg.src = thumb.dataset.imgSrc;
      });
    });

    pmVariants.innerHTML = product.variants.map(function(v, i) {
      return '<button type="button" class="pm-variant-btn ' + (i === 0 ? 'active' : '') + '" data-v-idx="' + i + '">' +
        '<div class="pm-variant-label">' + v.label + '</div>' +
        '<div class="pm-variant-sub">₱' + v.price.toFixed(2) + (v.servingNote ? ' · ' + v.servingNote : '') + '</div>' +
        '</button>';
    }).join('');

    pmVariants.querySelectorAll('.pm-variant-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        pmVariants.querySelectorAll('.pm-variant-btn').forEach(function(b) { b.classList.remove('active'); });
        btn.classList.add('active');
        modalVariantIdx = Number(btn.dataset.vIdx);
        if (pmFeedback) pmFeedback.style.display = 'none';
        renderModalPrice();
      });
    });

    renderModalPrice();

    if (pmAlsoGrid && product.also) {
      pmAlsoGrid.innerHTML = product.also.map(function(apid) {
        const meta = productMeta[apid];
        const alsoProd = productDB[apid];
        if (!meta || !alsoProd) return '';
        return '<button type="button" class="pm-also-item" data-also-id="' + apid + '">' +
          '<div class="pm-also-img-wrap"><img src="' + meta.img + '" alt="' + meta.label + '"></div>' +
          '<div class="pm-also-name">' + (alsoProd.shortName || meta.label) + '</div>' +
          '<div class="pm-also-price">From ₱' + alsoProd.variants[0].price.toFixed(2) + '</div>' +
          '</button>';
      }).join('');

      pmAlsoGrid.querySelectorAll('.pm-also-item').forEach(function(btn) {
        btn.addEventListener('click', function() {
          window.openProductModal(btn.dataset.alsoId);
        });
      });
    }

    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  function closeProductModal() {
    modalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  pmClose.addEventListener('click', closeProductModal);
  modalOverlay.addEventListener('click', function(e) {
    if (e.target === modalOverlay) closeProductModal();
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modalOverlay.classList.contains('open')) {
      closeProductModal();
    }
  });

  pmQtyMinus.addEventListener('click', function() {
    modalQty = Math.max(1, modalQty - 1);
    pmQtyNum.textContent = String(modalQty);
    if (pmFeedback) pmFeedback.style.display = 'none';
    renderModalPrice();
  });

  pmQtyPlus.addEventListener('click', function() {
    modalQty += 1;
    pmQtyNum.textContent = String(modalQty);
    if (pmFeedback) pmFeedback.style.display = 'none';
    renderModalPrice();
  });

  pmAddBtn.addEventListener('click', function() {
    const product = productDB[modalProductId];
    if (!product) return;
    const variant = product.variants[modalVariantIdx] || product.variants[0];
    const cart = getCart();
    const existing = cart.find(function(item) {
      return item.name === product.name && item.variant === variant.label;
    });
    if (existing) {
      existing.qty += modalQty;
      existing.img = product.images[0];
    } else {
      cart.push({
        id: Date.now(),
        name: product.name,
        variant: variant.label,
        price: variant.price,
        qty: modalQty,
        img: product.images[0]
      });
    }
    saveCart(cart);
    updateCartCount();
    if (pmFeedbackText) {
      pmFeedbackText.textContent = 'Added ' + modalQty + ' × ' + variant.label;
    }
    if (pmFeedback) pmFeedback.style.display = 'flex';
  });

  // Quick Add directly from catalog card footer without opening modal
  document.querySelectorAll('.catalog-quick-add').forEach(function(btn) {
    const originalText = btn.textContent;
    btn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      const pid = btn.dataset.quickAdd;
      const product = productDB[pid];
      if (!product) return;
      const variant = product.variants[0];
      const cart = getCart();
      const existing = cart.find(function(item) {
        return item.name === product.name && item.variant === variant.label;
      });
      if (existing) {
        existing.qty += 1;
        existing.img = product.images[0];
      } else {
        cart.push({
          id: Date.now(),
          name: product.name,
          variant: variant.label,
          price: variant.price,
          qty: 1,
          img: product.images[0]
        });
      }
      saveCart(cart);
      updateCartCount();
      btn.textContent = '✓ Added';
      btn.classList.add('added');
      window.setTimeout(function() {
        btn.textContent = originalText;
        btn.classList.remove('added');
      }, 1200);
    });
  });

  // Intercept product card & hero CTA clicks to open modal instead of switching page
  document.querySelectorAll('#menu-products a[data-product-id], #hero a[data-product-id]').forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      window.openProductModal(link.dataset.productId);
    });
  });

  // Also intercept navbar search result clicks on the home page to open modal
  document.addEventListener('click', function(e) {
    const resultLink = e.target.closest('a.search-result-item');
    if (!resultLink) return;
    const href = resultLink.getAttribute('href') || '';
    const match = href.match(/id=([a-z0-9]+)/i);
    if (match && productDB[match[1]]) {
      e.preventDefault();
      const desktopResults = document.getElementById('search-results');
      const mobileResults = document.getElementById('mobile-search-results');
      if (desktopResults) desktopResults.classList.remove('open');
      if (mobileResults) mobileResults.classList.remove('open');
      window.openProductModal(match[1]);
    }
  });
});


