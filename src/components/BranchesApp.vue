<template>
  <section class="branches-section">
    <div class="container">
      <div class="header-box">
        <h2 class="main-title">Our <span class="red">17 Retail Branches</span></h2>
        <div class="title-underline"></div>
      </div>

      <div class="branch-grid">
        <div 
          v-for="(branch, index) in branches" 
          :key="index" 
          class="branch-card"
          @click="selectedBranch = branch"
        >
          <div class="card-content">
            <span class="city-name">{{ branch.city }}</span>
            <h3 class="branch-display-name">{{ branch.name }}</h3>
          </div>
          <div class="card-footer">
            <span>View Location Details</span>
            <i class="fas fa-chevron-right"></i>
          </div>
        </div>
      </div>

      <transition name="fade">
        <div v-if="selectedBranch" class="detail-overlay" @click.self="selectedBranch = null">
          <div class="detail-modal">
            <button class="close-btn" @click="selectedBranch = null">&times;</button>
            
            <div class="modal-body">
              <div class="branch-photo-side">
                <div class="image-container">
                  <img :src="getBranchImg(selectedBranch.city)" alt="Branch Photo" class="main-shop-img" />
                </div>
                <div class="address-box">
                  <h4>{{ selectedBranch.name }}</h4>
                  <p><i class="fas fa-map-marker-alt"></i> {{ selectedBranch.city }}, Tamil Nadu</p>
                  
                  <button class="map-link" @click="goToMap(selectedBranch.mapUrl)">
                    Open in Google Maps
                  </button>
                </div>
              </div>

              <div class="branch-stock-side">
                <h4>Available at this Location</h4>
                <div class="mini-brand-display">
                  <div v-for="(img, i) in brandImgs" :key="i" class="mini-bag">
                    <img :src="img" alt="Rice Bag" />
                  </div>
                </div>
                <div class="stock-info">
                  <p class="stock-note"><strong>Current Stock:</strong> Annai, RP, Palani Andavar, Chotta Bheem, Thangamyil</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </section>
</template>

<script>
export default {
  data() {
    return {
      selectedBranch: null,
      // Ensure these paths match your folder exactly
      brandImgs: [
        require('@/assets/images/brands/annai.png'),
        require('@/assets/images/brands/rp.png'),
        require('@/assets/images/brands/palani.png'),
        require('@/assets/images/brands/bheem.png'),
        require('@/assets/images/brands/rp.png')
      ],
      branches: [
        { city: 'PERUMANALLUR', name: 'RP RICE MUNDY PERUMANALLUR', mapUrl: 'https://www.google.com/maps/search/RP+RICE+MUNDY+PERUMANALLUR' },
        { city: 'KANAKKAMPALAYAM', name: 'RP Modern Rice Mill - Retail', mapUrl: 'https://www.google.com/maps/search/RP+Modern+Rice+Mill+Retail+KANAKKAMPALAYAM' },
        { city: 'KUNNATHUR', name: 'RP Modern Rice Mill Shop - 3', mapUrl: 'https://www.google.com/maps/search/RP+Modern+Rice+Mill+KUNNATHUR' },
        { city: 'SAMALAPURAM', name: 'RP RICE MUNDY SAMALAPURAM', mapUrl: 'https://www.google.com/maps/search/RP+RICE+MUNDY+SAMALAPURAM' },
        { city: 'VIJAYAMANGALAM', name: 'RP RICE MUNDY VIJAYAMANGALAM', mapUrl: 'https://www.google.com/maps/search/RP+RICE+MUNDY+VIJAYAMANGALAM' },
        { city: 'MALAYAPALAYAM', name: 'RP RICE MUNDY Malayapalayam', mapUrl: 'https://www.google.com/maps/search/RP+RICE+MUNDY+MALAYAPALAYAM' },
        { city: 'PALLAGOUNDENPALAYAM', name: 'RP RICE MUNDY THORAVALLUR', mapUrl: 'https://www.google.com/maps/search/RP+RICE+MUNDY+PALLAGOUNDENPALAYAM' },
        { city: 'GETTICHIVIYUR', name: 'RP RICE MUNDY GETTICHIVIYUR', mapUrl: 'https://www.google.com/maps/search/RP+RICE+MUNDY+GETTICHIVIYUR' },
        { city: 'THINGALORE', name: 'RP RICE MUNDY THINGALORE', mapUrl: 'https://www.google.com/maps/search/RP+RICE+MUNDY+THINGALORE' },
        { city: 'PERUNDHURAI', name: 'RP RICE MUNDY PERUNDHURAI', mapUrl: 'https://www.google.com/maps/search/RP+RICE+MUNDY+PERUNDHURAI' },
        { city: 'VELLERAVELI', name: 'RP RICE MUNDY VELLERAVELI', mapUrl: 'https://www.google.com/maps/search/RP+RICE+MUNDY+VELLERAVELI' },
        { city: 'SAVAKATTUPALAYAM', name: 'RP MODERN RICE MILL - RETAIL', mapUrl: 'https://www.google.com/maps/search/RP+MODERN+RICE+MILL+SAVAKATTUPALAYAM' },
        { city: 'PANDIYAN NAGAR', name: 'RP RICE MUNDY PANDIYAN NAGAR', mapUrl: 'https://www.google.com/maps/search/RP+RICE+MUNDY+PANDIYAN+NAGAR' },
        { city: 'THORAVALLUR', name: 'RP RICE MUNDY THORAVALLUR', mapUrl: 'https://www.google.com/maps/search/RP+RICE+MUNDY+THORAVALLUR' },
        { city: 'CHENGAPALLI', name: 'RP MODERN RICE MILL-RETAIL', mapUrl: 'https://www.google.com/maps/search/RP+MODERN+RICE+MILL+CHENGAPALLI' },
        { city: 'VAVIPALAYAM', name: 'RP MODERN RICE MILL RETAIL SHOP', mapUrl: 'https://www.google.com/maps/search/RP+MODERN+RICE+MILL+VAVIPALAYAM' },
        { city: 'NEGAMAM', name: 'RP RICE MUNDY NEGAMAM', mapUrl: 'https://www.google.com/maps/search/RP+RICE+MUNDY+NEGAMAM' }
      ]
    }
  },
  methods: {
    getBranchImg(city) {
      try {
        // Looks for images like "negamam.jpg" in src/assets/images/branches/
        return require(`@/assets/images/branches/${city.toLowerCase().replace(/\s+/g, '')}.jpg`);
      } catch (e) {
        // Fallback image if specific photo is missing
        return 'https://via.placeholder.com/600x400?text=Shop+Photo+Updating';
      }
    },
    goToMap(url) {
      if (url) window.open(url, '_blank');
    }
  }
}
</script>

<style scoped>
.branches-section { padding: 40px 0; background: #fff; }
.container { max-width: 1400px; margin: 0 auto; padding: 0 20px; }
.header-box { text-align: center; margin-bottom: 40px; }
.main-title { font-size: 40px; font-weight: 900; color: #1a1a1a; text-transform: uppercase; }
.red { color: #D32F2F; }
.title-underline { width: 60px; height: 5px; background: #D32F2F; margin: 15px auto; }

/* Branch Grid */
.branch-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.branch-card {
  background: #fdfdfd;
  border: 1px solid #eee;
  padding: 25px;
  border-radius: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.city-name { color: #FF6D00; font-weight: 800; font-size: 12px; letter-spacing: 1px; }
.branch-display-name { font-size: 18px; font-weight: 800; margin: 10px 0; color: #1a1a1a; line-height: 1.4; }
.card-footer { display: flex; justify-content: space-between; align-items: center; color: #D32F2F; font-size: 13px; font-weight: 700; margin-top: 15px;}

.branch-card:hover { transform: translateY(-5px); border-color: #D32F2F; box-shadow: 0 10px 20px rgba(0,0,0,0.05); }

/* Popup Overlay */
.detail-overlay {
  position: fixed;
  top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.7);
  backdrop-filter: blur(5px);
  display: flex; align-items: center; justify-content: center;
  z-index: 9999; padding: 20px;
}

.detail-modal {
  background: white; width: 100%; max-width: 950px;
  border-radius: 24px; position: relative; overflow: hidden;
  box-shadow: 0 25px 50px rgba(0,0,0,0.3);
}

.close-btn {
  position: absolute; top: 15px; right: 20px; font-size: 30px;
  background: #fff; border-radius: 50%; width: 40px; height: 40px;
  border: none; cursor: pointer; color: #1a1a1a; z-index: 10;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.modal-body { display: grid; grid-template-columns: 1.2fr 1fr; }

.branch-photo-side { background: #fff; border-right: 1px solid #eee; }
.image-container { width: 100%; height: 320px; overflow: hidden; }
.main-shop-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s; }
.address-box { padding: 30px; }
.address-box h4 { font-size: 26px; font-weight: 900; margin-bottom: 10px; color: #1a1a1a; }
.address-box p { color: #666; font-size: 16px; margin-bottom: 20px; }

.map-link { 
  padding: 14px 28px; background: #D32F2F; color: white; 
  border: none; border-radius: 12px; font-weight: 800; 
  cursor: pointer; text-transform: uppercase; letter-spacing: 1px;
  transition: background 0.3s;
}
.map-link:hover { background: #b71c1c; }

.branch-stock-side { padding: 40px; background: #fafafa; }
.branch-stock-side h4 { font-size: 20px; font-weight: 900; margin-bottom: 30px; text-align: center;}

/* Mini Rice Bag Layout */
.mini-brand-display { 
  display: grid; 
  grid-template-columns: repeat(3, 1fr); 
  gap: 15px; 
  margin-bottom: 30px; 
}
.mini-bag { background: white; padding: 10px; border-radius: 10px; box-shadow: 0 4px 10px rgba(0,0,0,0.05); }
.mini-bag img { width: 100%; height: 110px; object-fit: contain; }

.stock-info { border-top: 1px solid #eee; padding-top: 20px; }
.stock-note { color: #444; font-size: 14px; line-height: 1.6; text-align: center; }

/* Animations */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter, .fade-leave-to { opacity: 0; }

@media (max-width: 850px) {
  .modal-body { grid-template-columns: 1fr; }
  .image-container { height: 250px; }
}
</style>