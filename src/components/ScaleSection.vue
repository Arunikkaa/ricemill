<template>
  <section class="mill-scale">
    <div class="container">
      <div class="scale-grid">
        <div class="scale-item">
          <span class="scale-label">Production Power</span>
          <h2 class="scale-num">40<span class="unit">Tons</span></h2>
          <p class="scale-desc">Daily milling capacity powered by world-class Sortex technology.</p>
        </div>

        <div class="scale-item">
          <span class="scale-label">Direct Reach</span>
          <h2 class="scale-num">17</h2>
          <p class="scale-desc">Exclusive retail branches bringing mill-fresh rice to your doorstep.</p>
        </div>

        <div class="scale-item">
          <span class="scale-label">Legacy</span>
          <h2 class="scale-num">40<span class="unit">+</span></h2>
          <p class="scale-desc">Years of expertise in delivering consistent quality rice.</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mill-scale { background: #1a1a1a; padding: 70px 0; color: #fff; }
.container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
.scale-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 40px; }
.scale-item { border-left: 5px solid #D32F2F; padding-left: 25px; }
.scale-label { font-size: 14px; font-weight: 800; text-transform: uppercase; color: #FF6D00; }
.scale-num { font-size: 65px; font-weight: 900; margin: 5px 0; line-height: 1; }
.unit { font-size: 25px; color: #D32F2F; }
.scale-desc { font-size: 17px; opacity: 0.8; line-height: 1.5; }
@media (max-width: 992px) { .scale-grid { grid-template-columns: 1fr; } }
</style>