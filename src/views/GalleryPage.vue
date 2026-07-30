<template>
  <section class="gallery-page">

    <!-- HERO TITLE -->
    <div class="gallery-header">
      <h1>Inside Our Mill</h1>
      <p>Explore our infrastructure, production process and quality standards.</p>
    </div>

    <!-- FILTER TABS -->
    <div class="filter-tabs">
      <button
        v-for="cat in categories"
        :key="cat"
        :class="{ active: activeCategory === cat }"
        @click="activeCategory = cat"
      >
        {{ cat }}
      </button>
    </div>

    <!-- IMAGE GRID -->
    <transition-group name="fade" tag="div" class="gallery-grid">
      <div
        v-for="image in filteredImages"
        :key="image.id"
        class="gallery-item"
        @click="openPreview(image.src)"
      >
        <img :src="image.src" />
        <div class="overlay">
          <span>{{ image.title }}</span>
        </div>
      </div>
    </transition-group>

    <!-- IMAGE PREVIEW POPUP -->
    <div v-if="previewImage" class="lightbox" @click="previewImage = null">
      <img :src="previewImage" class="lightbox-img" />
    </div>

  </section>
</template>

<script>
export default {
  data() {
    return {
      activeCategory: "All",
      previewImage: null,

      categories: [
        "All",
        "Infrastructure",
        "Process",
        "Products",
        "Certificates"
      ],

      images: [
        // Infrastructure
        { id: 1, src: "https://images.unsplash.com/photo-1586201375761-83865001e31b", category: "Infrastructure", title: "Milling Machine" },
        { id: 2, src: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b", category: "Infrastructure", title: "Warehouse Storage" },

        // Process
        { id: 3, src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef", category: "Process", title: "Paddy Field" },
        { id: 4, src: "https://images.unsplash.com/photo-1606787366850-de6330128bfc", category: "Process", title: "Rice Cleaning" },

        // Products
        { id: 5, src: "https://images.unsplash.com/photo-1586201375809-0b5a82c21220", category: "Products", title: "Premium Rice" },
        { id: 6, src: "https://images.unsplash.com/photo-1604908554027-56c5b9a4e5b1", category: "Products", title: "Packed Bags" },

        // Certificates
        { id: 7, src: "https://images.unsplash.com/photo-1581090700227-1e8e5a4d0b2f", category: "Certificates", title: "Quality Certificate" }
      ]
    };
  },

  computed: {
    filteredImages() {
      if (this.activeCategory === "All") {
        return this.images;
      }
      return this.images.filter(
        img => img.category === this.activeCategory
      );
    }
  },

  methods: {
    openPreview(src) {
      this.previewImage = src;
    }
  }
};
</script>

<style scoped>
.gallery-page {
  padding: 120px 8% 80px;
  background: #f9f7f2;
  min-height: 100vh;
}

/* Header */
.gallery-header {
  text-align: center;
  margin-bottom: 40px;
}

.gallery-header h1 {
  font-size: 2.8rem;
  font-weight: 900;
}

.gallery-header p {
  color: #555;
  margin-top: 10px;
}

/* Tabs */
.filter-tabs {
  text-align: center;
  margin-bottom: 40px;
}

.filter-tabs button {
  margin: 5px 10px;
  padding: 10px 25px;
  border-radius: 30px;
  border: 1px solid #d32f2f;
  background: transparent;
  color: #d32f2f;
  cursor: pointer;
  transition: 0.3s;
  font-weight: 600;
}

.filter-tabs button.active,
.filter-tabs button:hover {
  background: #d32f2f;
  color: white;
}

/* Grid */
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
}

/* Items */
.gallery-item {
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  cursor: pointer;
}

.gallery-item img {
  width: 100%;
  height: 250px;
  object-fit: cover;
  transition: 0.5s;
}

.gallery-item:hover img {
  transform: scale(1.1);
}

/* Overlay */
.overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: 0.4s;
}

.overlay span {
  color: white;
  font-weight: bold;
  font-size: 18px;
}

.gallery-item:hover .overlay {
  opacity: 1;
}

/* Lightbox */
.lightbox {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

.lightbox-img {
  max-width: 90%;
  max-height: 80%;
  border-radius: 15px;
  animation: zoomIn 0.4s ease;
}

/* Animations */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.4s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: scale(0.9);
}

@keyframes zoomIn {
  from { transform: scale(0.8); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
</style>