<template>
  <section class="leadership-impact">
    <div class="container">
      <div class="impact-grid">
        
        <div class="impact-card">
          <h3 class="impact-title">Our <span class="red">Vision</span></h3>
          <div class="impact-divider"></div>
          <p class="impact-desc">
            To be the global benchmark of excellence in the rice processing industry, 
            defined by our commitment to technological purity and the 
            unwavering trust of our customers.
          </p>
        </div>

        <div class="impact-card">
          <h3 class="impact-title">Our <span class="red">Mission</span></h3>
          <div class="impact-divider"></div>
          <p class="impact-desc">
            To harmonize traditional agricultural values with 21st-century sortex technology, 
            delivering hygienic, nutrient-dense rice while empowering our local farming community.
          </p>
        </div>

        <div class="impact-card">
          <h3 class="impact-title">Our <span class="red">Quality</span></h3>
          <div class="impact-divider"></div>
          <p class="impact-desc">
            Operating at a 40-ton daily capacity, we enforce rigorous multi-stage sortex 
            purification to ensure zero-impurity output across all our retail and wholesale channels.
          </p>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.leadership-impact {
  padding: 100px 0;
  background: #ffffff;
}

.container {
  max-width: 1300px;
  margin: 0 auto;
  padding: 0 20px;
}

.impact-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 50px; /* Increased gap for a more premium feel */
}

.impact-card {
  padding: 20px; /* Removed heavy padding for a cleaner look */
  transition: transform 0.3s ease;
}

/* BIG AND BOLD TITLES */
.impact-title {
  font-size: 42px; /* Huge bold headings */
  font-weight: 900;
  color: #1a1a1a;
  text-transform: uppercase;
  letter-spacing: -1px;
  margin-bottom: 20px;
}

.red {
  color: #D32F2F;
}

/* Bold Red Underline */
.impact-divider {
  width: 80px;
  height: 6px;
  background: #D32F2F;
  margin-bottom: 30px;
  border-radius: 2px;
}

/* BIG AND CLEAR DESCRIPTION */
.impact-desc {
  font-size: 20px; /* Increased font size for content */
  line-height: 1.8;
  color: #333;
  font-weight: 500; /* Medium weight for better visibility */
}

.impact-card:hover {
  transform: translateY(-5px);
}

@media (max-width: 1024px) {
  .impact-grid {
    grid-template-columns: 1fr;
    gap: 60px;
  }
  .impact-title {
    font-size: 36px;
  }
  .impact-desc {
    font-size: 18px;
  }
}
</style>