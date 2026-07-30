<template>
  <section id="about" class="about-section">
    <div class="container">
      <div class="about-grid">
        <div class="about-content">
          <div class="brand-tag">SINCE 1985</div>
          <h2 class="main-heading">
            Modern Tech. <br />
            <span class="text-red">Traditional Trust.</span>
          </h2>
          <p class="description">
            RP Modern Rice Mill began as a small family-run grocery store. With a strong foundation built on quality, trust, and customer satisfaction, we have grown into a leading production powerhouse in the region.
          </p>
          <div class="brand-tags-container">
            <span v-for="brand in brands" :key="brand" class="tag">{{ brand }}</span>
          </div>
        </div>

        <div class="about-image-wrapper">
          <div class="image-border">
            <img src="@/assets/logo-and-bags.jpg" alt="RP Rice Brands" class="main-img" />
          </div>
          <div class="experience-box">
            <span class="exp-num">40</span>
            <span class="exp-text">TONS PER DAY <br> CAPACITY</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  data() {
    return {
      brands: ['Annai', 'RP', 'Palani Andavar', 'Chotta Bheem', 'Thangamyil']
    }
  }
}
</script>

<style scoped>
.about-section { padding: 100px 0; background: #fff; overflow: hidden; }
.container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
.about-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 80px; align-items: center; }

.brand-tag { color: #FF6D00; font-weight: 800; letter-spacing: 3px; margin-bottom: 15px; }
.main-heading { font-size: 4rem; line-height: 1.1; font-weight: 900; color: #1a1a1a; margin-bottom: 25px; }
.text-red { color: #D32F2F; }
.description { font-size: 1.2rem; color: #555; line-height: 1.8; margin-bottom: 30px; }

.brand-tags-container { display: flex; flex-wrap: wrap; gap: 10px; }
.tag { background: #fdf2f2; color: #D32F2F; padding: 8px 18px; border-radius: 50px; font-weight: 700; font-size: 0.9rem; border: 1px solid #f9dcdc; }

.about-image-wrapper { position: relative; }
.image-border { border-radius: 40px 0 40px 0; overflow: hidden; box-shadow: 25px 25px 0px #FF6D00; }
.main-img { width: 100%; display: block; transition: 0.5s; }
.main-img:hover { transform: scale(1.05); }

.experience-box {
  position: absolute; bottom: -30px; left: -30px;
  background: #D32F2F; color: white; padding: 25px 35px;
  border-radius: 15px; box-shadow: 0 15px 30px rgba(211, 47, 47, 0.3);
}
.exp-num { font-size: 2.5rem; font-weight: 900; display: block; line-height: 1; }
.exp-text { font-size: 0.75rem; font-weight: 700; letter-spacing: 1px; }

@media (max-width: 992px) {
  .about-grid { grid-template-columns: 1fr; text-align: center; }
  .brand-tags-container { justify-content: center; }
  .main-heading { font-size: 3rem; }
  .image-border { box-shadow: 15px 15px 0px #FF6D00; }
}
</style>