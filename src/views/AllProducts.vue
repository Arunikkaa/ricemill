<template>
  <div class="all-products-page">

    <!-- HERO -->
    <header class="catalog-hero">
      <div class="container">
        <h1 class="main-title">
          RP <span class="highlight">MODERN</span> CATALOG
        </h1>
      </div>
    </header>

    <!-- FILTER -->
    <nav class="sticky-filter">
      <div class="container">
        <div class="filter-group">
          <button 
            v-for="cat in categories" 
            :key="cat"
            @click="activeCategory = cat"
            :class="['filter-pill', { active: activeCategory === cat }]"
          >
            {{ cat }}
          </button>
        </div>
      </div>
    </nav>

    <!-- PRODUCTS -->
    <section class="catalog-body">
      <div class="container">
        <transition-group name="fade" tag="div" class="professional-grid">

          <div 
            v-for="product in filteredProducts" 
            :key="product.id" 
            class="product-card"
            @click="goToDetail(product)"
          >
            <div class="image-container">
              <img 
                :src="product.image || fallbackImage" 
                :alt="product.name" 
                class="product-img" 
              />

              <div class="category-badge">
                {{ product.category }}
              </div>

              <div class="overlay">
                <h3 class="product-name">
                  {{ product.name }}
                </h3>

                <button class="enquiry-action" @click.stop="goToDetail(product)">
                  View Details
                </button>
              </div>
            </div>
          </div>

        </transition-group>
      </div>
    </section>

  </div>
</template>

<script>
export default {
  name: "AllProducts",

  data() {
    return {
      fallbackImage: "https://via.placeholder.com/400x300?text=No+Image",

      activeCategory: "ALL PRODUCTS",

      categories: ["ALL PRODUCTS", "RICE", "GRAINS", "BRAN"],

      products: [

        {
          id: 1,
          name: "BASMATI RICE",
          category: "RICE",
          image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800",
          description: "Premium aromatic long grain rice loved worldwide."
        },
        {
          id: 2,
          name: "SEERAGA SAMBA",
          category: "RICE",
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjCoAherj18xqlTXHCGwX2bLAOosP3BSLMmQ&s",
          description: "Small grain rice ideal for authentic biryani preparation."
        },
        {
          id: 3,
          name: "PONNI RICE",
          category: "RICE",
          image: "https://tiimg.tistatic.com/fp/1/007/547/long-grains-white-organic-and-a-grade-ponni-rice-906.jpg",
          description: "Soft textured rice suitable for daily meals."
        },
        {
          id: 4,
          name: "RED RICE",
          category: "RICE",
          image: "https://www.shutterstock.com/shutterstock/videos/3452114495/thumb/1.jpg?ip=x480",
          description: "Traditional red rice rich in nutrients and fiber."
        },
        {
          id: 5,
          name: "IR20 RAW RICE",
          category: "RICE",
          image: "https://4.imimg.com/data4/HI/CW/MY-32699812/ir-20-rice.jpg",
          description: "High quality IR20 raw rice for bulk supply."
        },

        {
          id: 6,
          name: "WHEAT",
          category: "GRAINS",
          image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800",
          description: "Premium whole wheat grains."
        },
        {
          id: 7,
          name: "OATS",
          category: "GRAINS",
          image: "https://www.shutterstock.com/shutterstock/videos/3546950139/thumb/1.jpg?ip=x480",
          description: "Healthy oats suitable for breakfast and feed."
        },
        {
          id: 8,
          name: "CORN",
          category: "GRAINS",
          image: "https://static.vecteezy.com/system/resources/thumbnails/053/979/274/small/yellow-corn-kernels-arranged-neatly-on-a-light-surface-showcasing-their-vibrant-color-and-natural-texture-photo.jpg",
          description: "High quality corn grains for food and feed."
        },
        {
          id: 9,
          name: "MILLET",
          category: "GRAINS",
          image: "https://media.istockphoto.com/id/1400438871/photo/pear-millet-background.jpg?s=612x612&w=0&k=20&c=0GlBeceuX9Q_AZ0-CH57_A5s7_tD769N2f_jrbNcbrw=",
          description: "Nutritious millet packed with natural minerals."
        },

        {
          id: 10,
          name: "RICE BRAN",
          category: "BRAN",
          image: "https://media.istockphoto.com/id/2190023235/photo/texture-of-rice-bran.jpg?s=612x612&w=0&k=20&c=p2XMnyymCEnjDL0qzEgPAAGPGpsVysSqIeibfbI66mU=",
          description: "Nutritious rice bran suitable for feed and oil extraction."
        },
        {
          id: 11,
          name: "OAT BRAN",
          category: "BRAN",
          image: "https://images.unsplash.com/photo-1583120516057-790efba6f830?w=800",
          description: "Healthy oat bran rich in fiber."
        },
        {
          id: 12,
          name: "MAIZE BRAN",
          category: "BRAN",
          image: "",
          description: "Maize bran suitable for feed production."
        }
      ]
    };
  },

  computed: {
    filteredProducts() {
      if (this.activeCategory === "ALL PRODUCTS") {
        return this.products;
      }
      return this.products.filter(
        p => p.category === this.activeCategory
      );
    }
  },

  methods: {
    goToDetail(product) {
      this.$router.push({
        name: "ProductDetail",
        params: { id: product.id }
      });
    }
  }
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700&family=Playfair+Display:wght@700&display=swap');

.all-products-page {
  background: linear-gradient(to bottom, #fafafa, #f3f3f3);
  padding-top: 120px;
  font-family: 'Plus Jakarta Sans', sans-serif;
}

.container {
  max-width: 1250px;
  margin: auto;
  padding: 0 20px;
}

.catalog-hero {
  text-align: center;
  padding: 30px 0 25px;
}

.main-title {
  font-family: 'Playfair Display', serif;
  font-size: 38px;
  margin: 0;
}

.highlight {
  color: #D32F2F;
}

.sticky-filter {
  background: white;
  padding: 18px 0;
  position: sticky;
  top: 100px;
  z-index: 50;
  border-bottom: 1px solid #eee;
}

.filter-group {
  display: flex;
  justify-content: center;
  gap: 15px;
  flex-wrap: wrap;
}

.filter-pill {
  padding: 10px 25px;
  border-radius: 30px;
  border: 1px solid #ddd;
  background: white;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-pill.active {
  background: #D32F2F;
  color: white;
  border-color: #D32F2F;
}

.catalog-body {
  padding: 50px 0;
}

.professional-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 35px;
}

.product-card {
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
  transition: 0.4s ease;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 18px 40px rgba(0,0,0,0.1);
}

.image-container {
  height: 300px;
  position: relative;
  overflow: hidden;
}

.product-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: 0.6s ease;
}

.product-card:hover .product-img {
  transform: scale(1.08);
}

.overlay {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 25px;
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
  color: white;
}

.product-name {
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 12px;
}

.enquiry-action {
  background: white;
  color: #111;
  border: none;
  padding: 9px 18px;
  font-weight: 600;
  border-radius: 30px;
  cursor: pointer;
  transition: 0.3s ease;
}

.enquiry-action:hover {
  background: #D32F2F;
  color: white;
}

.category-badge {
  position: absolute;
  top: 15px;
  left: 15px;
  background: rgba(255,255,255,0.9);
  padding: 5px 12px;
  font-size: 11px;
  font-weight: 700;
  border-radius: 20px;
}

.fade-enter-active,
.fade-leave-active {
  transition: 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>