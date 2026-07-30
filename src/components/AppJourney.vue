<template>
  <section class="compact-history">
    <div class="container">
      <div class="section-header">
        <span class="badge">Our Journey</span>
        <h2 class="title">Legacy in <span class="red">Grains</span></h2>
      </div>

      <div class="history-grid">
        <div class="milestone-item">
          <div class="year-circle">1985</div>
          <div class="info-card">
            <h4>THE START</h4>
            <p>Founded as a family grocery store by Mr. R. Palanisamy.</p>
          </div>
        </div>

        <div class="milestone-item">
          <div class="year-circle">2009</div>
          <div class="info-card">
            <h4>EVOLUTION</h4>
            <p>Established RP Modern Mill with 20-ton capacity.</p>
          </div>
        </div>

        <div class="milestone-item">
          <div class="year-circle">2015</div>
          <div class="info-card">
            <h4>BRANDING</h4>
            <p>Launched Annai & RP brands across the district.</p>
          </div>
        </div>

        <div class="milestone-item">
          <div class="year-circle">2020</div>
          <div class="info-card">
            <h4>TECH RISE</h4>
            <p>Integrated advanced Sortex cleaning technology.</p>
          </div>
        </div>

        <div class="milestone-item active">
          <div class="year-circle">2025</div>
          <div class="info-card">
            <h4>LEADERSHIP</h4>
            <p>40-ton capacity & 17 outlets serving the region.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.compact-history {
  padding: 80px 0;
  background: #fff;
}

.section-header { text-align: center; margin-bottom: 60px; }
.badge { 
  color: #D32F2F; 
  font-weight: 800; 
  letter-spacing: 4px; 
  text-transform: uppercase; 
  font-size: 14px; 
  display: block;
  margin-bottom: 10px;
}
.title { font-size: 52px; font-weight: 900; color: #1a1a1a; }
.red { color: #D32F2F; }

/* The Grid Layout */
.history-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.milestone-item {
  position: relative;
  text-align: center;
  padding: 0 10px;
}

/* Bigger, Bolder Year Circles */
.year-circle {
  width: 100px;
  height: 100px;
  background: #fdfdfd;
  border: 3px solid #eee;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 25px;
  font-weight: 900;
  color: #1a1a1a;
  font-size: 22px; /* Increased font size */
  transition: 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  z-index: 2;
  position: relative;
  box-shadow: 0 5px 15px rgba(0,0,0,0.05);
}

/* Connecting Line */
.milestone-item:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 50px;
  left: 55%;
  width: 100%;
  height: 3px;
  background: #f0f0f0;
  z-index: 1;
}

/* Bolder Info Cards */
.info-card {
  padding: 10px;
  transition: 0.4s;
}

.info-card h4 { 
  font-size: 20px; /* Increased branding/tech size */
  color: #1a1a1a; 
  margin-bottom: 12px; 
  font-weight: 900; 
  text-transform: uppercase;
  letter-spacing: 1px;
}

.info-card p { 
  font-size: 16px; /* Increased description size */
  line-height: 1.5; 
  color: #444;
  font-weight: 500;
}

/* Hover States */
.milestone-item:hover .year-circle {
  background: #D32F2F;
  border-color: #D32F2F;
  color: white;
  transform: scale(1.15);
  box-shadow: 0 10px 20px rgba(211, 47, 47, 0.3);
}

.milestone-item:hover h4 {
  color: #D32F2F;
}

/* Active 2025 style */
.active .year-circle {
  background: #FF6D00;
  border-color: #FF6D00;
  color: white;
  box-shadow: 0 10px 20px rgba(255, 109, 0, 0.3);
}

.active h4 {
  color: #FF6D00;
}

@media (max-width: 1024px) {
  .history-grid { grid-template-columns: 1fr; gap: 40px; }
  .milestone-item:not(:last-child)::after { display: none; }
  .year-circle { width: 90px; height: 90px; }
}
</style>