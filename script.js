// ===== HAMBURGER MENU =====
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileNav = document.getElementById('mobileNav');

// Create overlay element
const overlay = document.createElement('div');
overlay.className = 'menu-overlay';
document.body.appendChild(overlay);

function toggleMenu() {
    hamburgerBtn.classList.toggle('open');
    mobileNav.classList.toggle('open');
    overlay.classList.toggle('open');
    
    // Prevent body scroll when menu is open
    if (mobileNav.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function closeMenu() {
    hamburgerBtn.classList.remove('open');
    mobileNav.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = '';
}

// Open/close on button click
if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleMenu);
}

// Close on overlay click
overlay.addEventListener('click', closeMenu);

// Close on link click (navigation)
document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Close on window resize (if resizing to desktop while menu is open)
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});

// ===== DEALS DATA – EDIT THIS ARRAY WEEKLY =====
const weeklyDeals = [
    {
        title: "Mobile taxi Advertising", 
            price: "60,000 UGX", 
            desc: "Valid for 3 months.", 
            tag: "LIMITED TIME",
            image: "images/taxis.jpg"
    },
    {
        title: "Business Cards Package",
        price: "50,000 UGX",
        desc: "100 premium double-sided cards. Full color, any design.",
        tag: "BEST VALUE",
        expiry: "This week only",
        image: "images/business-cards.jpg"
    },
    {
        title: "Laptop Service", 
            price: "25,000 UGX", 
            desc: "Full cleaning + software optimization.", 
            tag: "TECH SPECIAL",
            image: "images/laptop-campaign.jpg"
    },
    {
        title: "Banner Printing",
        price: "80,000 UGX",
        desc: "3x6 ft outdoor banner, full color, ready in 24 hours.",
        tag: "PRINT SALE",
        expiry: "Limited time",
        image: "images/printing.jpg"
    },
    {
        title: "Logo Design Package",
        price: "80,000 UGX",
        desc: "Professional logo + 3 concepts + 2 revisions.",
        tag: "BRANDING",
        expiry: "Ongoing",
        image: "images/social-graphics.jpg"
    },
    {
        title: "City Bilboards",
        price: "300,000 UGX",
        desc: "Attractive and eye catching.",
        tag: "BRANDING",
        expiry: "Limited time",
        image: "images/bilboard.jpg"
    }
];

// Render deals on deals.html
if (document.getElementById('dealsGrid')) {
    const dealsGrid = document.getElementById('dealsGrid');
    
    function renderDeals() {
        dealsGrid.innerHTML = weeklyDeals.map(deal => `
            <div class="deal-card" data-deal="${deal.title}">
                <div class="deal-image">
                    <img src="${deal.image}" alt="${deal.title}" onerror="this.src='https://placehold.co/600x400/f5f5f5/666?text=${encodeURIComponent(deal.title)}'">
                </div>
                <div class="deal-content">
                    <span class="deal-tag">${deal.tag}</span>
                    <h3>${deal.title}</h3>
                    <div class="deal-price">${deal.price}</div>
                    <div class="deal-desc">${deal.desc}</div>
                    <div class="deal-expiry">⏱️ ${deal.expiry}</div>
                </div>
            </div>
        `).join('');
        
        // Add click handlers
        document.querySelectorAll('.deal-card').forEach(card => {
            card.addEventListener('click', () => {
                const dealTitle = card.getAttribute('data-deal');
                const message = `Hi, I'm interested in the deal: ${dealTitle}. Is it still available?`;
                window.open(`https://wa.me/256703724736?text=${encodeURIComponent(message)}`, '_blank');
            });
        });
    }
    
    renderDeals();
}

// Render campaigns on homepage (if exists)
if (document.getElementById('campaignsGrid')) {
    const campaigns = [
        { 
            title: "Mobile taxi Advertising", 
            price: "60,000 UGX", 
            desc: "Valid for 3 months.", 
            tag: "LIMITED TIME",
            image: "images/taxis.jpg"
        },
        { 
            title: "Business Card Package", 
            price: "50,000 UGX", 
            desc: "100 premium double-sided cards.", 
            tag: "BEST VALUE",
            image: "images/business-cards.jpg"
        },
        { 
            title: "Laptop Service", 
            price: "25,000 UGX", 
            desc: "Full cleaning + software optimization.", 
            tag: "TECH SPECIAL",
            image: "images/laptop-campaign.jpg"
        }
    ];
    
    const campaignsGrid = document.getElementById('campaignsGrid');
    campaignsGrid.innerHTML = campaigns.map(campaign => `
        <div class="campaign-card" data-title="${campaign.title}">
            <div class="campaign-image">
                <img src="${campaign.image}" alt="${campaign.title}" onerror="this.src='https://placehold.co/600x400/f5f5f5/666?text=${encodeURIComponent(campaign.title)}'">
            </div>
            <div class="campaign-content">
                <h3>${campaign.title}</h3>
                <div class="campaign-price">${campaign.price}</div>
                <div class="campaign-desc">${campaign.desc}</div>
                <span class="campaign-tag">${campaign.tag}</span>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.campaign-card').forEach(card => {
        card.addEventListener('click', () => {
            const title = card.getAttribute('data-title');
            const message = `Hi, I'm interested in: ${title}. Please share more details.`;
            window.open(`https://wa.me/256703724736?text=${encodeURIComponent(message)}`, '_blank');
        });
    });
}

// Service inquiry buttons
document.querySelectorAll('.service-inquire').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const service = btn.getAttribute('data-service');
        const message = `Hi, I'm interested in: ${service}. Can you send me pricing and details?`;
        window.open(`https://wa.me/256703724736?text=${encodeURIComponent(message)}`, '_blank');
    });
});

// Service row click (entire row)
document.querySelectorAll('.service-row').forEach(row => {
    row.addEventListener('click', () => {
        const service = row.getAttribute('data-service');
        if (service) {
            const message = `Hi, I'm interested in: ${service}. Can you send me pricing and details?`;
            window.open(`https://wa.me/256703724736?text=${encodeURIComponent(message)}`, '_blank');
        }
    });
});

// Contact form handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contactName').value;
        const phone = document.getElementById('contactPhone').value;
        const interest = document.getElementById('contactInterest').value;
        const message = document.getElementById('contactMessage').value;
        
        let whatsappMsg = `New inquiry from website:\n\n`;
        whatsappMsg += `Name: ${name}\n`;
        whatsappMsg += `Phone: ${phone}\n`;
        if (interest) whatsappMsg += `Interest: ${interest}\n`;
        if (message) whatsappMsg += `Message: ${message}\n`;
        
        window.open(`https://wa.me/256703724736?text=${encodeURIComponent(whatsappMsg)}`, '_blank');
        
        // Optional: Reset form
        contactForm.reset();
    });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});