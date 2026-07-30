<template>
  <section class="legacy-section">
    <div class="container">
      <div class="header-container">
        <span class="animated-tag">Our Milestones</span>
        <h2 class="legacy-title">The Evolution of <span class="highlight">RP Rice</span></h2>
      </div>

      <div class="timeline-fluid">
        <div class="path-line"></div>

        <div class="milestone-block left">
          <div class="milestone-card" data-aos="fade-right">
            <div class="year-hex">1985</div>
            <div class="card-inner">
              <h3>The Humble Beginning</h3>
              <p>Founded by <strong>Mr. R. Palanisamy</strong> as a small family-run grocery store built with dedication and quality. This laid the foundation for the prestigious Sri Palani Andavar Rice Mill.</p>
            </div>
            <div class="connector-dot"></div>
          </div>
        </div>

        <div class="milestone-block right">
          <div class="milestone-card" data-aos="fade-left">
            <div class="year-hex">2009</div>
            <div class="card-inner">
              <h3>Modern Expansion</h3>
              <p>Partnering with his sons, <strong>Mr. P. Gunasekaran</strong> & <strong>Mr. P. Govindasamy</strong>, the brand established RP Modern Rice Mill with 20 tons/day capacity and advanced machinery.</p>
            </div>
            <div class="connector-dot"></div>
          </div>
        </div>

        <div class="milestone-block left active-milestone">
          <div class="milestone-card" data-aos="fade-right">
            <div class="year-hex">2025</div>
            <div class="card-inner">
              <h3>Regional Leadership</h3>
              <p>Today, we proudly operate with a <strong>40 tons/day</strong> production capacity and a vast network of <strong>17 retail outlets</strong>, delivering the purest rice within a 100km radius.</p>
            </div>
            <div class="connector-dot"></div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.legacy-section {
  padding: 120px 0;
  background-color: #ffffff;
  overflow: hidden;
}

.header-container {
  text-align: center;
  margin-bottom: 100px;
}

.animated-tag {
  color: #D32F2F;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 5px;
  font-size: 14px;
  display: block;
  margin-bottom: 15px;
}

.legacy-title {
  font-size: 52px;
  font-weight: 900;
  color: #1a1a1a;
}

.highlight {
  color: #FF6D00;
}

/* Timeline Core */
.timeline-fluid {
  position: relative;
  max-width: 1000px;
  margin: 0 auto;
}

.path-line {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 4px;
  background: #f0f0f0;
  transform: translateX(-50%);
}

.path-line::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 50%; /* Animates how far we've come */
  background: linear-gradient(to bottom, #FF6D00, #D32F2F);
}

.milestone-block {
  display: flex;
  justify-content: flex-end;
  padding-right: 50%;
  position: relative;
  margin-bottom: 80px;
  width: 100%;
}

.milestone-block.right {
  justify-content: flex-start;
  padding-right: 0;
  padding-left: 50%;
}

/* Card Styles */
.milestone-card {
  width: 85%;
  position: relative;
  background: #fff;
  padding: 40px;
  border-radius: 25px;
  box-shadow: 0 15px 45px rgba(0,0,0,0.06);
  transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  cursor: pointer;
  border: 1px solid #f0f0f0;
}

.milestone-card:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 25px 50px rgba(211, 47, 47, 0.1);
  border-color: #D32F2F;
}

.year-hex {
  position: absolute;
  top: -25px;
  background: #D32F2F;
  color: white;
  padding: 10px 25px;
  font-weight: 900;
  font-size: 20px;
  border-radius: 50px;
  box-shadow: 0 10px 20px rgba(211, 47, 47, 0.3);
}

.left .year-hex { right: 40px; }
.right .year-hex { left: 40px; }

.card-inner h3 {
  font-size: 24px;
  font-weight: 800;
  color: #1a1a1a;
  margin-bottom: 15px;
  transition: 0.3s;
}

.milestone-card:hover h3 {
  color: #D32F2F;
}

.card-inner p {
  color: #666;
  line-height: 1.7;
  font-size: 16px;
}

/* The Dot on the central line */
.connector-dot {
  position: absolute;
  top: 50%;
  width: 20px;
  height: 20px;
  background: #fff;
  border: 4px solid #D32F2F;
  border-radius: 50%;
  z-index: 5;
  transition: 0.4s;
}

.left .connector-dot { right: -61px; transform: translateY(-50%); }
.right .connector-dot { left: -61px; transform: translateY(-50%); }

.milestone-card:hover + .connector-dot {
  background: #D32F2F;
  transform: translateY(-50%) scale(1.5);
}

/* Active Milestone State */
.active-milestone .year-hex {
  background: #FF6D00;
}
.active-milestone .connector-dot {
  border-color: #FF6D00;
}

/* Mobile Styling */
@media (max-width: 768px) {
  .path-line { left: 20px; }
  .milestone-block, .milestone-block.right {
    padding-left: 50px;
    padding-right: 0;
    justify-content: flex-start;
  }
  .milestone-card { width: 100%; }
  .left .connector-dot, .right .connector-dot { left: -41px; }
  .left .year-hex, .right .year-hex { left: 20px; right: auto; }
}
</style>