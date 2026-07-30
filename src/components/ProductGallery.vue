<template>
  <section class="products-section" id="products">
    <div class="container">
      <div class="header-box">
        <span class="top-tag">Premium Quality</span>
        <h2 class="main-title">Our <span class="orange">Rice Varieties</span></h2>
        <div class="title-line"></div>
      </div>

      <div class="product-grid">
        <div class="product-card">
          <div class="image-holder">
            <img src="https://deera.in/cdn/shop/files/Ponni_Double_Boiled_Rice_1_grande.jpg?v=1736957046" alt="Ponni Rice" />
          </div>
          <div class="product-inner">
            <h3 class="p-name">Ponni</h3>
            <p class="p-type">Premium Aged</p>
            <p class="p-desc">Perfectly aged grains with a traditional aroma for authentic meals.</p>
          </div>
        </div>

        <div class="product-card">
          <div class="image-holder">
            <img src="https://static.vecteezy.com/system/resources/thumbnails/003/668/701/small/uncooked-basmati-rice-photo.jpg" alt="IR20 Rice" />
          </div>
          <div class="product-inner">
            <h3 class="p-name">IR20</h3>
            <p class="p-type">Superior Steam</p>
            <p class="p-desc">High-energy grains processed to retain maximum natural nutrition.</p>
          </div>
        </div>

        <div class="product-card">
          <div class="image-holder">
            <img src="https://media.istockphoto.com/id/153737841/photo/rice.jpg?s=612x612&w=0&k=20&c=lfO7iLT0UsDDzra0uBOsN1rvr2d5OEtrG2uwbts33_c=" alt="CO 51 Rice" />
          </div>
          <div class="product-inner">
            <h3 class="p-name">CO 51</h3>
            <p class="p-type">Daily Staple</p>
            <p class="p-desc">Clean, white, and consistent quality for your everyday household needs.</p>
          </div>
        </div>

        <div class="product-card">
          <div class="image-holder">
            <img src="https://img500.exportersindia.com/product_images/bc-500/dir_100/2973030/ponni-rice-1649757.jpg" alt="Rajabogam Rice" />
          </div>
          <div class="product-inner">
            <h3 class="p-name">Rajabogam</h3>
            <p class="p-type">Elite Selection</p>
            <p class="p-desc">Our finest slender grains, preferred for superior taste and texture.</p>
          </div>
        </div>

        <div class="product-card highlight">
          <div class="image-holder">
            <img src="https://sudhantira.com/cdn/shop/products/seeraga-samba-jeera-samba-organic-277265.jpg?v=1752227089&width=3840" alt="Seeraga Samba" />
          </div>
          <div class="product-inner">
            <h3 class="p-name">Seeraga Samba</h3>
            <p class="p-type">Biryani Special</p>
            <p class="p-desc">Fragrant small grains, the heart of authentic South Indian Biryani.</p>
          </div>
        </div>

        <div class="product-card highlight">
          <div class="image-holder">
            <img src="https://media.istockphoto.com/id/519309790/photo/pile-of-raw-basmati-rice-with-a-spoon.jpg?s=612x612&w=0&k=20&c=A9A87HykypkOo5qLMQm6bZjBQn83NE1NHMppw8-6Tnc=" alt="Basmati Rice" />
          </div>
          <div class="product-inner">
            <h3 class="p-name">Basmati</h3>
            <p class="p-type">Long Grain</p>
            <p class="p-desc">Extra-long aromatic grains, perfect for Pulao and special feasts.</p>
          </div>
        </div>
      </div>

      <div class="explore-container">
        <router-link to="/all-products" class="btn-explore">
          Explore All Products
          <i class="fas fa-arrow-right icon-right"></i>
        </router-link>
      </div>

    </div>
  </section>
</template>

<style scoped>
/* ... (Keep your existing styles) ... */
.products-section { 
  padding: 100px 0 80px 0; 
  background: #fff; 
  scroll-margin-top: 80px;
}
.container { max-width: 1300px; margin: 0 auto; padding: 0 20px; }
.header-box { text-align: center; margin-bottom: 60px; }
.top-tag { color: #D32F2F; font-weight: 800; text-transform: uppercase; letter-spacing: 3px; font-size: 13px; }
.main-title { font-size: 45px; font-weight: 900; color: #1a1a1a; margin-top: 10px; }
.orange { color: #FF6D00; }
.title-line { width: 60px; height: 4px; background: #D32F2F; margin: 15px auto; }

.product-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 30px; }

.product-card {
  background: #fff;
  border-radius: 25px;
  border: 1px solid #eee;
  overflow: hidden;
  transition: all 0.4s ease;
  box-shadow: 0 10px 30px rgba(0,0,0,0.03);
}

.image-holder {
  width: 100%;
  height: 220px;
  overflow: hidden;
  background: #f9f9f9;
}

.image-holder img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.product-inner { padding: 30px; text-align: center; }
.p-name { font-size: 28px; font-weight: 900; color: #1a1a1a; margin-bottom: 5px; }
.p-type { font-size: 12px; font-weight: 800; color: #FF6D00; text-transform: uppercase; margin-bottom: 15px; letter-spacing: 1px;}
.p-desc { font-size: 15px; line-height: 1.6; color: #666; }

.product-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(211, 47, 47, 0.1);
  border-color: #fbdada;
}

.product-card:hover img { transform: scale(1.1); }
.product-card:hover .p-name { color: #D32F2F; }
.highlight { border-color: #ffe0b2; }

/* NEW STYLES FOR THE BUTTON */
.explore-container {
  text-align: center;
  margin-top: 50px;
}

.btn-explore {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: #1a1a1a; /* Dark professional color */
  color: white;
  padding: 16px 40px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 800;
  text-transform: uppercase;
  font-size: 14px;
  letter-spacing: 1px;
  transition: all 0.3s ease;
  box-shadow: 0 10px 20px rgba(0,0,0,0.1);
}

.btn-explore:hover {
  background: #D32F2F; /* Turns RP Red on hover */
  transform: translateY(-3px);
  box-shadow: 0 15px 25px rgba(211, 47, 47, 0.2);
}

.icon-right {
  transition: transform 0.3s ease;
}

.btn-explore:hover .icon-right {
  transform: translateX(5px);
}

@media (max-width: 992px) { .product-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .product-grid { grid-template-columns: 1fr; } }
</style>