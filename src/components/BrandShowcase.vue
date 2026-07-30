<template>
  <section class="brand-showcase" id="brand">
    <div class="container">
      <div class="header-box">
        <h2 class="main-title">Five Brands, <span class="red">One Promise</span></h2>
        <div class="title-underline"></div>
      </div>

      <div class="brand-row">
        
        <div class="brand-item">
          <div class="image-wrap">
            <img src="@/assets/images/brands/annai.png" alt="Annai" />
          </div>
          <h3 class="brand-title">Annai</h3>
        </div>

        <div class="brand-item">
          <div class="image-wrap">
            <img src="@/assets/images/brands/rp.png" alt="RP Premium" />
          </div>
          <h3 class="brand-title">RP Premium</h3>
        </div>

        <div class="brand-item">
          <div class="image-wrap">
            <img src="@/assets/images/brands/palani.png" alt="Palani Andavar" />
          </div>
          <h3 class="brand-title">Palani Andavar</h3>
        </div>

        <div class="brand-item">
          <div class="image-wrap">
            <img src="@/assets/images/brands/bheem.png" alt="Chotta Bheem" />
          </div>
          <h3 class="brand-title">Chotta Bheem</h3>
        </div>

        <div class="brand-item">
          <div class="image-wrap">
            <img src="@/assets/images/brands/rp.png" alt="Thangamyil" />
          </div>
          <h3 class="brand-title">Thangamyil</h3>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.brand-showcase {
  padding: 20px 0 40px 0; /* Extremely tight top spacing */
  background: #ffffff;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 10px;
}

.header-box {
  text-align: center;
  margin-bottom: 25px; /* Pulls bags closer to heading */
}

.main-title {
  font-size: 46px;
  font-weight: 900;
  color: #1a1a1a;
  text-transform: uppercase;
  margin: 0;
}

.red { color: #D32F2F; }

.title-underline {
  width: 60px;
  height: 4px;
  background: #D32F2F;
  margin: 8px auto 0;
}

.brand-row {
  display: flex;
  justify-content: center;
  align-items: flex-end;
  gap: 10px; /* Tight gap between bags */
}

.brand-item {
  flex: 1;
  text-align: center;
  max-width: 240px; /* Prevents bags from getting too wide */
}

.image-wrap {
  margin-bottom: 10px;
}

.image-wrap img {
  width: 90%;
  /* FORCING HEIGHT: This will make them tall and equal */
  height: 300px; 
  object-fit: fill; /* This stretches the image to be exactly 400px tall */
  filter: drop-shadow(0 15px 25px rgba(0,0,0,0.12));
  transition: transform 0.3s ease;
}

.brand-title {
  font-size: 24px; 
  font-weight: 900;
  color: #1a1a1a;
  margin-top: 5px;
}

/* Interaction */
.brand-item:hover .image-wrap img {
  transform: scale(1.03);
  filter: drop-shadow(0 20px 35px rgba(211, 47, 47, 0.15));
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .brand-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .image-wrap img { height: 320px; }
}

@media (max-width: 768px) {
  .brand-row { grid-template-columns: repeat(2, 1fr); }
  .main-title { font-size: 30px; }
}
</style>