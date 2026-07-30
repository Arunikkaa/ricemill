<template>
  <footer class="main-footer" id="contact">
    <div class="container">
      <div class="footer-grid">
        
        <div class="footer-col">
          <div class="footer-logo">
            <img src="@/assets/logo.png" alt="RP Logo" class="logo-img" v-if="hasLogo" />
            <h3 class="footer-brand">RP MODERN <span class="red">RICE MILL</span></h3>
          </div>
          <div class="address-details">
            <p><i class="fas fa-map-marker-alt"></i> 5/190, Aathiyur Pirivu, NH544,<br>Perumanallur, Tirupur, Tamil Nadu 641666</p>
            <p><i class="fas fa-phone-alt"></i> +91 98765 43210</p>
            <p><i class="fas fa-envelope"></i> rp@gmail.com</p>
          </div>
        </div>

        <div class="footer-col">
          <h4 class="col-title">Quick Links</h4>
          <ul class="footer-links">
            <li><router-link :to="{ path: '/', hash: '#home' }">Home</router-link></li>
            <li><router-link :to="{ path: '/', hash: '#about' }">About Us</router-link></li>
            <li><router-link :to="{ path: '/', hash: '#brand' }">Our Brands</router-link></li>
            <li><router-link to="/mill-gallery">Gallery</router-link></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4 class="col-title">Connect With Us</h4>
          <p class="social-text">Follow us for updates on premium rice varieties.</p>
          <div class="social-icons">
            <a href="https://wa.me/919876543210" target="_blank" class="social-link whatsapp" title="WhatsApp">
              <i class="fab fa-whatsapp"></i>
            </a>
            <a href="https://facebook.com" target="_blank" class="social-link facebook" title="Facebook">
              <i class="fab fa-facebook-f"></i>
            </a>
            <a href="https://instagram.com" target="_blank" class="social-link instagram" title="Instagram">
              <i class="fab fa-instagram"></i>
            </a>
            <a href="mailto:rp@gmail.com" class="social-link mail" title="Email Us">
              <i class="fas fa-envelope"></i>
            </a>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2026 RP Modern Rice Mill. All Rights Reserved.</p>
        <div class="design-credit">Designed for Excellence</div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'TheFooter',
  data() {
    return {
      hasLogo: true // Set to true so your logo shows up
    }
  }
}
</script>

<style scoped>
.main-footer {
  background: #1a1a1a;
  color: #ffffff;
  padding: 60px 0 20px 0;
  border-top: 5px solid #D32F2F;
}

.container {
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr;
  gap: 40px;
  margin-bottom: 40px;
}

.footer-logo { display: flex; align-items: center; gap: 15px; margin-bottom: 20px; }
.logo-img { width: 40px; height: auto; }
.footer-brand { font-size: 22px; font-weight: 900; }
.red { color: #D32F2F; }

.address-details p {
  color: #bbb;
  font-size: 15px;
  line-height: 1.8;
  margin-bottom: 12px;
  display: flex;
  gap: 12px;
}
.address-details i { color: #D32F2F; width: 20px; text-align: center; }

.col-title { font-size: 20px; font-weight: 800; margin-bottom: 25px; position: relative; }
.col-title::after { content: ''; position: absolute; left: 0; bottom: -8px; width: 40px; height: 3px; background: #D32F2F; }

.footer-links { list-style: none; padding: 0; }
.footer-links li { margin-bottom: 12px; }

/* Styling router-links like normal links */
.footer-links a, 
.footer-links .router-link-active { 
  color: #bbb; 
  text-decoration: none; 
  transition: 0.3s; 
  cursor: pointer;
}

.footer-links a:hover { color: #D32F2F; padding-left: 5px; }

.social-text { color: #bbb; margin-bottom: 20px; font-size: 14px; }

.social-icons {
  display: flex;
  gap: 15px;
}

.social-link {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-decoration: none;
  font-size: 22px;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.1);
}

.whatsapp:hover { background: #25D366; transform: translateY(-5px); }
.facebook:hover { background: #1877F2; transform: translateY(-5px); }
.instagram:hover { background: #E4405F; transform: translateY(-5px); }
.mail:hover { background: #D32F2F; transform: translateY(-5px); }

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 20px;
  display: flex;
  justify-content: space-between;
  color: #777;
  font-size: 13px;
}

@media (max-width: 850px) {
  .footer-grid { grid-template-columns: 1fr; }
}
</style>