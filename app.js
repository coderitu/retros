// Initialize Lucide Icons
lucide.createIcons();

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mock Property Data
const properties = [
  {
    id: 1,
    title: "Luxury Vertex Apartment",
    location: "Nanyuki",
    price: "Kes 24,000/mo",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "2-bed",
    beds: 2,
    baths: 2,
    sqft: 1200,
    badge: "Featured"
  },
  {
    id: 2,
    title: "Seaside Grand Villa",
    location: "Thingithu, Nanyuki",
    price: "Kes 52,000/mo",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "4-bed",
    beds: 4,
    baths: 3,
    sqft: 3400,
    badge: "Premium"
  },
  {
    id: 3,
    title: "Downtown Studio Loft",
    location: "Muthaiga, Nanyuki",
    price: "Kes 18,000/mo",
    image: "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "studio",
    beds: 0,
    baths: 1,
    sqft: 650,
    badge: "Hot Deal"
  },
  {
    id: 4,
    title: "Modern Suburban Home",
    location: "Teachers, Nanyuki",
    price: "Kes 31,000/mo",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "3-bed",
    beds: 3,
    baths: 2.5,
    sqft: 2200,
    badge: null
  },
  {
    id: 5,
    title: "Cozy City Apartment",
    location: "Nturukuma, Nanyuki",
    price: "Kes 16,000/mo",
    image: "https://images.unsplash.com/photo-1502672260266-1c1de2d9d000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "1-bed",
    beds: 1,
    baths: 1,
    sqft: 800,
    badge: null
  },
  {
    id: 6,
    title: "Mountain Retreat AirBnB",
    location: "Town, Nanyuki",
    price: "Kes 2,500/night",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "airbnb",
    beds: 2,
    baths: 2,
    sqft: 1500,
    badge: "Superhost"
  },
  {
    id: 7,
    title: "Penthouse Suite",
    location: "Muthaiga, Nanyuki",
    price: "Kes 80,000/mo",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "4-bed",
    beds: 4,
    baths: 4,
    sqft: 4500,
    badge: "Luxury"
  },
  {
    id: 8,
    title: "Sunlit Minimalist Studio",
    location: "Makutano, Nanyuki",
    price: "Kes 21,000/mo",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "studio",
    beds: 0,
    baths: 1,
    sqft: 500,
    badge: null
  },
  {
    id: 9,
    title: "Lakeview Cabin AirBnB",
    location: "Teachers, Nanyuki",
    price: "Kes 1,800/night",
    image: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "airbnb",
    beds: 3,
    baths: 2,
    sqft: 1800,
    badge: "Popular"
  },
  {
    id: 10,
    title: "Eco Green Apartment",
    location: "Teachers, Nanyuki",
    price: "Kes 22,000/mo",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "2-bed",
    beds: 2,
    baths: 2,
    sqft: 1100,
    badge: "Eco-Friendly"
  },
  {
    id: 11,
    title: "Urban Loft AirBnB",
    location: "Town ,Nanyuki",
    price: "Kes 1,500/night",
    image: "https://images.unsplash.com/photo-1502672023488-70e25813eb80?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "airbnb",
    beds: 1,
    baths: 1,
    sqft: 750,
    badge: "Popular"
  },
  {
    id: 12,
    title: "Luxury 3-Bed Penthouse",
    location: "Stadium, Nanyuki",
    price: "Kes 65,000/mo",
    image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "3-bed",
    beds: 3,
    baths: 3,
    sqft: 2800,
    badge: "Premium"
  },
  {
    id: 13,
    title: "Sunny 1-Bed Condo",
    location: "Makutano, Nanyuki",
    price: "Kes 19,000/mo",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "1-bed",
    beds: 1,
    baths: 1,
    sqft: 850,
    badge: null
  },
  {
    id: 14,
    title: "Spacious 4-Bed Family Home",
    location: "Thingithu, Nanyuki",
    price: "Kes 40,000/mo",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "4-bed",
    beds: 4,
    baths: 3.5,
    sqft: 3200,
    badge: "Family Friendly"
  },
  {
    id: 15,
    title: "Victorian Era 4-Bed Home",
    location: "Baraka, Nanyuki",
    price: "Kes 45,000/mo",
    image: "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "4-bed",
    beds: 4,
    baths: 3,
    sqft: 2900,
    badge: "Historic"
  },
  {
    id: 16,
    title: "Industrial 3-Bed Loft",
    location: "Ruai, Nanyuki",
    price: "Kes 32,000/mo",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "3-bed",
    beds: 3,
    baths: 2,
    sqft: 2100,
    badge: null
  },
  {
    id: 17,
    title: "Charming 2-Bed Bungalow",
    location: "Nturukuma, Nanyuki",
    price: "Kes 26,000/mo",
    image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "2-bed",
    beds: 2,
    baths: 2,
    sqft: 1400,
    badge: "Cozy"
  },
  {
    id: 18,
    title: "Luxury High-Rise 1-Bed",
    location: "Muthaiga, Nanyuki",
    price: "Kes 38,000/mo",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "1-bed",
    beds: 1,
    baths: 1,
    sqft: 750,
    badge: "Premium"
  },
  {
    id: 19,
    title: "Creative Studio Workspace",
    location: "Town, Nanyuki",
    price: "Kes 20,000/mo",
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "studio",
    beds: 0,
    baths: 1,
    sqft: 600,
    badge: "Bright"
  },
  {
    id: 20,
    title: "Tropical Villa AirBnB",
    location: "Town, Nanyuki",
    price: "Kes 3,500/night",
    image: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "airbnb",
    beds: 3,
    baths: 3,
    sqft: 2500,
    badge: "Superhost"
  },
  {
    id: 21,
    title: "Rustic Cabin AirBnB",
    location: "Sweetwaters, Nanyuki",
    price: "Kes 1,200/night",
    image: "https://images.unsplash.com/photo-1587061949409-02df41d5e562?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "airbnb",
    beds: 2,
    baths: 1,
    sqft: 900,
    badge: "Getaway"
  },
  {
    id: 22,
    title: "Executive 3-Bed Townhouse",
    location: "Teachers, Nanyuki",
    price: "Kes 42,000/mo",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "3-bed",
    beds: 3,
    baths: 3.5,
    sqft: 2400,
    badge: null
  },
  {
    id: 23,
    title: "Quaint 1-Bed Cottage",
    location: "Makutano, Nanyuki",
    price: "Kes 17,000/mo",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "1-bed",
    beds: 1,
    baths: 1,
    sqft: 700,
    badge: "Historic"
  },
  {
    id: 24,
    title: "Sleek Urban Studio",
    location: "Town, Nanyuki",
    price: "Kes 23,000/mo",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    type: "studio",
    beds: 0,
    baths: 1,
    sqft: 550,
    badge: "Modern"
  }
];

const grid = document.getElementById('property-grid');

// Render Properties
function renderProperties(data) {
  grid.innerHTML = '';

  if (data.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--color-text-light);">No properties found for this category.</p>';
    return;
  }

  data.forEach((prop, index) => {
    // Add staggered animation delay
    const animationDelay = `${index * 0.1}s`;

    // Construct badge HTML if badge is present
    const badgeHtml = prop.badge ? `<div class="card-badge">${prop.badge}</div>` : '';

    const card = document.createElement('div');
    card.className = 'property-card';
    card.style.animationDelay = animationDelay;
    card.innerHTML = `
      <div class="card-image-wrap">
        ${badgeHtml}
        <img src="${prop.image}" alt="${prop.title}">
        <div class="card-price">${prop.price}</div>
      </div>
      <div class="card-content">
        <h3 class="card-title">${prop.title}</h3>
        <div class="card-location">
          <i data-lucide="map-pin"></i> ${prop.location}
        </div>
        <div class="card-features">
          <div class="feature">
            <i data-lucide="bed-single"></i>
            <span>${prop.beds === 0 ? 'Studio' : prop.beds + ' Beds'}</span>
          </div>
          <div class="feature">
            <i data-lucide="bath"></i>
            <span>${prop.baths} Baths</span>
          </div>
          <div class="feature">
            <i data-lucide="expand"></i>
            <span>${prop.sqft} sqft</span>
          </div>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  // Re-initialize lucide icons for newly injected icons
  lucide.createIcons();
}

// Initial render
renderProperties(properties);

// Filtering Logic
const filterButtons = document.querySelectorAll('.filter-btn');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active state
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filterType = btn.getAttribute('data-filter');

    if (filterType === 'all') {
      renderProperties(properties);
    } else {
      const filtered = properties.filter(prop => prop.type === filterType);
      renderProperties(filtered);
    }
  });
});
