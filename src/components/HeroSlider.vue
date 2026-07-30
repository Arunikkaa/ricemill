<template>
  <section id="home" class="hero-slider">
    <div class="slide-container">
      <div class="active-slide" :key="currentIndex">
        <img :src="images[currentIndex]" class="hero-img fade-in" />
        
        <div class="hero-overlay">
          <div class="content">
            <h2 class="text-orange">RP MODERN RICE MILL</h2>
            <h1>TRULY PURE! <br>SOFTLY DELICIOUS!</h1>
            <p class="hero-subtitle">Experience the finest quality grains processed with modern technology.</p>
            <button class="view-btn">View Products</button>
          </div>
        </div>
      </div>

      <button class="arrow prev" @click="prevSlide" aria-label="Previous Slide">&#10094;</button>
      <button class="arrow next" @click="nextSlide" aria-label="Next Slide">&#10095;</button>

      <div class="bottom-curve"></div>
    </div>
  </section>
</template>

<script>
export default {
  data() {5
    return {
      currentIndex: 0,
      // High-Definition Images (1920x1080+)
      images: [
        'https://images7.alphacoders.com/382/thumb-1920-382535.jpg',
 
'https://ganhuplee.com/wp-content/uploads/2024/06/shutterstock_1215524758-1-e1716517608523-1.jpg',
       'https://dewisriagrointernational.com/wp-content/uploads/2025/07/pngtree-basmati-rice-on-wooden-background-picture-image_15524877.png'  // Paddy/Harvest
      ]
    }
  },
  methods: {
    nextSlide() {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
    },
    prevSlide() {
      this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
    }
  },
  // Auto-slide every 5 seconds (Optional, like AMK site)
  mounted() {
    setInterval(this.nextSlide, 5000);
  }
}
</script>

<style scoped>
.hero-slider {
  height: 85vh; /* Standard Hero Height */
  margin-top: 100px; /* Adjust based on your Navbar height */
  position: relative;
  overflow: hidden;
  background-color: #000;
}

.slide-container {
  height: 100%;
  width: 100%;
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover; /* This keeps the image sharp and filled */
  position: absolute;
  top: 0;
  left: 0;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  /* Darker gradient on the left to make White text pop */
  background: linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 100%);
  display: flex;
  align-items: center;
  padding-left: 10%;
  z-index: 2;
}

.content {
  max-width: 700px;
}

.content h2 { 
  color: #FF6D00; /* RP Orange */
  letter-spacing: 3px;
  font-weight: 800;
  margin-bottom: 10px;
}

.content h1 { 
  color: white; 
  font-size: 3.8rem; 
  line-height: 1.1;
  font-weight: 900;
  margin-bottom: 15px;
  text-shadow: 2px 2px 10px rgba(0,0,0,0.5);
}

.hero-subtitle {
  color: #eee;
  font-size: 1.2rem;
  margin-bottom: 30px;
}

.view-btn {
  background: #D32F2F; /* RP Red */
  color: white;
  border: none;
  padding: 15px 45px;
  font-weight: bold;
  font-size: 1rem;
  border-radius: 50px;
  cursor: pointer;
  transition: 0.3s;
  text-transform: uppercase;
}

.view-btn:hover {
  background: #FF6D00;
  transform: scale(1.05);
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255,255,255,0.1);
  color: white;
  border: 1px solid rgba(255,255,255,0.3);
  font-size: 1.5rem;
  padding: 20px 15px;
  cursor: pointer;
  z-index: 10;
  transition: 0.3s;
}

.arrow:hover { 
  background: #D32F2F; 
  border-color: #D32F2F;
}

.prev { left: 0; border-radius: 0 5px 5px 0; }
.next { right: 0; border-radius: 5px 0 0 5px; }

.bottom-curve {
  position: absolute;
  bottom: -1px;
  width: 100%;
  height: 100px;
  background: white;
  /* Clip-path creates a much smoother curve than border-radius */
  clip-path: ellipse(80% 100% at 50% 100%);
  z-index: 5;
}

/* Smooth Fade Animation */
.fade-in {
  animation: fadeInEffect 0.8s ease-in-out;
}

@keyframes fadeInEffect {
  from { opacity: 0.4; }
  to { opacity: 1; }
}
</style>