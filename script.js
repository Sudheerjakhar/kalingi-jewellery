// ==========================================
// KILANGI JEWELLERY - JAVASCRIPT
// ==========================================

// Smooth Scroll Behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ==========================================
// SEARCH FUNCTIONALITY
// ==========================================
const searchInput = document.querySelector('.search input');
const searchIcon = document.querySelector('.search i');

searchIcon.addEventListener('click', () => {
  if (searchInput.value.trim()) {
    console.log('Searching for:', searchInput.value);
    // Add your search logic here
  }
});

searchInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && searchInput.value.trim()) {
    console.log('Searching for:', searchInput.value);
    // Add your search logic here
  }
});

// ==========================================
// HEADER ICONS - INTERACTIVE
// ==========================================
const headerIcons = document.querySelectorAll('.header-logos i');

headerIcons.forEach((icon, index) => {
  icon.addEventListener('click', () => {
    const actions = ['Wishlist', 'Profile', 'Cart'];
    console.log(actions[index] + ' clicked');
    
    // Add visual feedback
    icon.style.transform = 'scale(0.9)';
    setTimeout(() => {
      icon.style.transform = 'scale(1)';
    }, 150);
  });
});

// ==========================================
// PRODUCT CARD INTERACTIONS
// ==========================================
const productCards = document.querySelectorAll('.product-card');

productCards.forEach(card => {
  const dots = card.querySelectorAll('.dot');
  
  // Variant selection
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      dots.forEach(d => d.style.borderColor = '#999');
      dot.style.borderColor = '#1f3d36';
      dot.style.backgroundColor = dot.classList.contains('gold') ? '#e5cf8f' : '#cfcfcf';
    });
  });

  // Add to cart animation
  card.addEventListener('mouseenter', () => {
    card.style.cursor = 'pointer';
  });
});

// ==========================================
// BUTTONS - ADD TO CART / EXPLORE
// ==========================================
const primaryBtns = document.querySelectorAll('.primary-btn');
const shopBtn = document.querySelector('.shop-btn');

primaryBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Button feedback
    btn.textContent = '✓ Added!';
    btn.style.backgroundColor = '#1f3d36';
    btn.style.color = 'white';
    
    setTimeout(() => {
      btn.innerHTML = 'Explore the Elegance <i class="ri-arrow-right-line"></i>';
      btn.style.backgroundColor = '#FFF';
      btn.style.color = 'rgb(91, 90, 90)';
    }, 2000);
  });
});

if (shopBtn) {
  shopBtn.addEventListener('click', () => {
    const section = document.querySelector('.bestseller-section');
    section.scrollIntoView({ behavior: 'smooth' });
  });
}

// ==========================================
// GIFT CARDS - INTERACTIVE
// ==========================================
const giftCards = document.querySelectorAll('.gift-card');

giftCards.forEach(card => {
  const link = card.querySelector('a');
  
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const title = card.querySelector('h3').textContent;
    console.log('Shopping for:', title);
    alert(`Redirecting to ${title} collection...`);
  });
});

// ==========================================
// INTERSECTION OBSERVER - SCROLL ANIMATIONS
// ==========================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all animated elements
document.querySelectorAll('.product-card, .gift-card, .info-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// ==========================================
// FOOTER LINKS - INTERACTIVE
// ==========================================
const footerLinks = document.querySelectorAll('.footer-links li');

footerLinks.forEach(link => {
  link.addEventListener('click', () => {
    console.log('Footer link clicked:', link.textContent);
  });
});

// ==========================================
// NAVBAR SCROLL EFFECT
// ==========================================
let lastScrollTop = 0;
const navbar = document.querySelector('.header');

window.addEventListener('scroll', () => {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  
  if (scrollTop > 100) {
    navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
  } else {
    navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.05)';
  }
  
  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ==========================================
// MOBILE MENU TOGGLE (if needed)
// ==========================================
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    nav.classList.toggle('show');
    
    const spans = menuBtn.querySelectorAll('span');
    if (nav.classList.contains('show')) {
      spans[0].style.transform = 'rotate(45deg) translate(10px, 10px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
    } else {
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  });
}

// ==========================================
// DYNAMIC PRODUCT DATA
// ==========================================
const products = {
  rings: [
    { name: 'Twisted Petal Gold Ring', price: '₹79,904' },
    { name: 'Classic Gold Ring', price: '₹59,904' }
  ],
  earrings: [
    { name: 'Golden Radiance Hoops', price: '₹39,904' },
    { name: 'Minimal Drop Earrings', price: '₹29,904' }
  ],
  pendants: [
    { name: 'Heart Gold Pendant', price: '₹19,904' }
  ],
  bracelets: [
    { name: 'Twisted Petal Gold Bracelet', price: '₹79,904' }
  ]
};

// ==========================================
// WISHLIST FUNCTIONALITY
// ==========================================
class Wishlist {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('kilangiWishlist')) || [];
  }

  add(product) {
    if (!this.items.find(item => item.name === product.name)) {
      this.items.push(product);
      this.save();
      console.log('Added to wishlist:', product.name);
      this.showNotification('Added to Wishlist ❤️');
    }
  }

  remove(productName) {
    this.items = this.items.filter(item => item.name !== productName);
    this.save();
  }

  save() {
    localStorage.setItem('kilangiWishlist', JSON.stringify(this.items));
  }

  showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #1f3d36;
      color: white;
      padding: 12px 20px;
      border-radius: 4px;
      z-index: 1000;
      animation: slideInRight 0.4s ease;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }
}

const wishlist = new Wishlist();

// Add wishlist functionality to heart icon
const heartIcon = document.querySelector('.ri-heart-line');
if (heartIcon) {
  heartIcon.addEventListener('click', () => {
    heartIcon.style.color = '#c9a24d';
    heartIcon.classList.toggle('ri-heart-fill');
    wishlist.showNotification('Wishlist Updated ❤️');
  });
}

// ==========================================
// SHOPPING CART FUNCTIONALITY
// ==========================================
class ShoppingCart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('kilangiCart')) || [];
  }

  add(product) {
    this.items.push(product);
    this.save();
    this.updateCount();
    console.log('Added to cart:', product.name);
  }

  remove(productName) {
    this.items = this.items.filter(item => item.name !== productName);
    this.save();
    this.updateCount();
  }

  save() {
    localStorage.setItem('kilangiCart', JSON.stringify(this.items));
  }

  updateCount() {
    const cartIcon = document.querySelector('.ri-shopping-bag-4-line');
    if (cartIcon && this.items.length > 0) {
      const badge = cartIcon.parentElement.querySelector('.cart-badge') || 
                   document.createElement('span');
      badge.className = 'cart-badge';
      badge.textContent = this.items.length;
      badge.style.cssText = `
        position: absolute;
        top: -5px;
        right: -5px;
        background: #c9a24d;
        color: white;
        border-radius: 50%;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.8rem;
        font-weight: 600;
      `;
      if (!cartIcon.parentElement.querySelector('.cart-badge')) {
        cartIcon.parentElement.style.position = 'relative';
        cartIcon.parentElement.appendChild(badge);
      }
    }
  }
}

const cart = new ShoppingCart();

// Add to cart on product card click
productCards.forEach(card => {
  card.addEventListener('dblclick', () => {
    const productName = card.querySelector('.product-title').textContent;
    const price = card.querySelector('.current').textContent;
    cart.add({ name: productName, price: price });
    
    const notification = document.createElement('div');
    notification.textContent = '✓ Added to Cart!';
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #1f3d36;
      color: white;
      padding: 12px 20px;
      border-radius: 4px;
      z-index: 1000;
      animation: slideInRight 0.4s ease;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 3000);
  });
});

// ==========================================
// PAGE LOAD ANIMATION
// ==========================================
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
});

// ==========================================
// CONTACT FORM SIMULATION
// ==========================================
const contactLinks = document.querySelectorAll('a[href="#contact"]');
contactLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Contact form would open here. Email: support@kilangi.com');
  });
});

// ==========================================
// CONSOLE WELCOME MESSAGE
// ==========================================
console.log('%c✨ Welcome to Kilangi Jewellery ✨', 'font-size: 20px; color: #c9a24d; font-weight: bold;');
console.log('%cDouble-click on any product to add to cart!', 'font-size: 14px; color: #1f3d36;');