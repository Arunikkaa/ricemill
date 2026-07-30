<template>
  <header class="main-header">
    <div class="top-bar">
      <div class="container top-bar-content">
        <div class="contact-item">
          <svg class="icon" viewBox="0 0 24 24" fill="white">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          <span>5/190, Aathiyur Perivu, NH544, Perumanallur, Tamil Nadu 641666</span>
        </div>

        <div class="contact-item">
          <svg class="icon" viewBox="0 0 24 24" fill="white">
            <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
          </svg>
          <span>rp@gmail.com</span>
        </div>
      </div>
    </div>

    <nav class="navbar">
      <div class="container nav-content">
        
        <router-link to="/" class="logo-area">
          <img src="@/assets/logo.png" alt="RP Logo" class="nav-logo-img" />
          <div class="brand-text">
            <span class="brand-rp">RP</span>
            <div class="brand-sub">
              <span class="modern">MODERN</span>
              <span class="rice-mill">RICE MILL</span>
            </div>
          </div>
        </router-link>
        
        <ul class="nav-links">
          <li><router-link :to="{ path: '/', hash: '#home' }">Home</router-link></li>
          <li><router-link :to="{ path: '/', hash: '#about' }">About Us</router-link></li>
          <li><router-link :to="{ path: '/', hash: '#products' }">Products</router-link></li>
          <li><router-link to="/mill-gallery">Gallery</router-link></li>
          <li><router-link :to="{ path: '/', hash: '#contact' }">Contact Us</router-link></li>
        </ul>

        <div class="search-icon">
          <button class="btn-enquiry">ENQUIRY</button>
        </div>
      </div>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'AppNavbar'
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700;900&display=swap');

.main-header {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  box-shadow: 0 2px 15px rgba(0,0,0,0.1);
}

.logo-area {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
}

.nav-logo-img {
  height: 60px;
  width: auto;
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1;
  font-family: 'Montserrat', sans-serif;
}

.brand-rp {
  font-size: 32px;
  font-weight: 900;
  color: #D32F2F;
  letter-spacing: -1px;
}

.brand-sub {
  display: flex;
  gap: 4px;
  margin-top: -2px;
}

.modern {
  font-size: 14px;
  font-weight: 700;
  color: #1a1a1a;
  letter-spacing: 1px;
}

.rice-mill {
  font-size: 14px;
  font-weight: 700;
  color: #FF6D00;
  letter-spacing: 1px;
}

.top-bar { background-color: #D32F2F; color: white; padding: 8px 0; font-size: 13px; }
.top-bar-content { display: flex; justify-content: flex-end; gap: 20px; }
.contact-item { display: flex; align-items: center; gap: 6px; }
.icon { width: 16px; height: 16px; }

.navbar { background-color: white; padding: 12px 0; }
.container { max-width: 1300px; margin: 0 auto; padding: 0 20px; }
.nav-content { display: flex; justify-content: space-between; align-items: center; }

.nav-links { display: flex; list-style: none; gap: 25px; }
.nav-links a {
  text-decoration: none;
  color: #333;
  font-weight: 700;
  text-transform: uppercase;
  font-size: 14px;
  transition: 0.3s;
}
.nav-links a:hover { color: #FF6D00; }

.btn-enquiry {
  background: #D32F2F;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  font-weight: 900;
  cursor: pointer;
  transition: 0.3s;
}
.btn-enquiry:hover { background: #FF6D00; transform: scale(1.05); }

@media (max-width: 900px) {
  .nav-links { display: none; }
}
</style>