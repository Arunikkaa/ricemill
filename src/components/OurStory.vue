<template>
  <section id="about" class="our-story">
    <div class="container story-wrapper">
      
      <div class="image-box">
        <img src="@/assets/ricemill.jpg" alt="Rice Mill" />

        <div class="mini-badge">
          <div class="badge-content">
            <span class="number">40+</span>
            <span class="label">Years of <br/> Excellence</span>
          </div>
        </div>
      </div>

      <div class="content-box">
        <span class="tag">Our Story</span>
        <h2 class="title">
          From Small Store to <br />
          <span>Modern Mill</span>
        </h2>
        <p>
          RP Modern Rice Mill began as a humble family-run grocery store
          built with dedication and commitment to quality. Over the years,
          we earned the trust of thousands of families.
        </p>
        <p>
          With growing demand and continuous innovation, we established
          advanced milling facilities, expanded production capacity and
          adopted modern technology to deliver hygienic, premium-quality rice.
        </p>
        <p>
          Today, we proudly stand as one of the region’s leading rice producers,
          serving customers daily with excellence and care.
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* ================= SECTION ================= */
.our-story {
  background: #fffcf8; /* Slightly cleaner off-white */
  padding: 100px 0 80px;
}

.story-wrapper {
  display: flex;
  align-items: center;
  gap: 70px;
  max-width: 1100px;
  margin: auto;
}

/* ================= IMAGE ================= */
.image-box {
  position: relative;
  flex: 0 0 450px; /* Slightly wider for better proportion */
  height: 480px;
  border-radius: 30px; /* Softer corners */
  overflow: visible; /* Changed to visible so badge can slightly overlap if needed */
}

.image-box img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 30px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
}

/* ⭐ COMPACT NEAT BADGE */
.mini-badge {
  position: absolute;
  bottom: -20px; /* Pops out slightly for a modern "layered" look */
  right: -20px;
  background: #D32F2F; /* Your brand Red */
  color: white;
  padding: 15px 25px;
  border-radius: 15px;
  box-shadow: 0 10px 25px rgba(211, 47, 47, 0.4);
  border: 4px solid white; /* Makes it stand out from the image */
}

.badge-content {
  display: flex;
  align-items: center;
  gap: 12px;
}

.number {
  font-size: 32px;
  font-weight: 900;
  line-height: 1;
}

.label {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  line-height: 1.3;
  opacity: 0.9;
}

/* ================= CONTENT ================= */
.content-box {
  flex: 1;
}

.tag {
  color: #D32F2F;
  font-size: 14px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 3px;
  position: relative;
  padding-left: 40px;
}

.tag::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  width: 30px;
  height: 2px;
  background: #D32F2F;
}

.title {
  margin-top: 25px;
  font-size: 52px;
  font-weight: 900;
  line-height: 1.1;
  color: #1a1a1a;
}

.title span {
  color: #FF6D00; /* Your brand Orange */
}

.content-box p {
  margin-top: 20px;
  font-size: 17px;
  line-height: 1.8;
  color: #444;
}

/* Responsive */
@media (max-width: 992px) {
  .story-wrapper {
    flex-direction: column;
    text-align: center;
    padding: 0 20px;
  }
  .image-box {
    flex: 0 0 auto;
    width: 100%;
    max-width: 450px;
  }
  .tag {
    padding-left: 0;
  }
  .tag::before { display: none; }
}
</style>