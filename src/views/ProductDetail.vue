<template>
  <div class="product-detail-page">

    <div class="container">

      <!-- Breadcrumb -->
      <div class="breadcrumb">
        <span @click="$router.push('/')">Home</span>
        <span>/</span>
        <span @click="$router.push('/all-products')">Products</span>
        <span>/</span>
        <span class="active">{{ product?.name }}</span>
      </div>

      <div v-if="product" class="detail-wrapper">

        <!-- LEFT IMAGE SECTION -->
        <div class="image-section">
          <img :src="product.image" :alt="product.name" />
        </div>

        <!-- RIGHT INFO SECTION -->
        <div class="info-section">
          <h1 class="product-title">{{ product.name }}</h1>

          <p class="product-category">
            Category: <strong>{{ product.category }}</strong>
          </p>

          <p class="product-description">
            {{ product.description }}
          </p>

          <ul class="product-features">
            <li>✔ Premium Quality</li>
            <li>✔ Hygienically Processed</li>
            <li>✔ Bulk Orders Available</li>
            <li>✔ Export Quality Standards</li>
          </ul>

          <div class="action-section">
            <button class="enquire-btn">
              Enquire Now
            </button>

            <button class="back-btn" @click="$router.push('/all-products')">
              Back to Products
            </button>
          </div>
        </div>

      </div>

    </div>

  </div>
</template>

<script>
export default {
  name: "ProductDetail",
  props: ["id"],

  data() {
    return {
      product: null,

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
          id: 10,
          name: "RICE BRAN",
          category: "BRAN",
          image: "https://media.istockphoto.com/id/2190023235/photo/texture-of-rice-bran.jpg?s=612x612&w=0&k=20&c=p2XMnyymCEnjDL0qzEgPAAGPGpsVysSqIeibfbI66mU=",
          description: "Nutritious rice bran suitable for feed and oil extraction."
        }
      ]
    };
  },

  mounted() {
    const productId = parseInt(this.id);
    this.product = this.products.find(p => p.id === productId);
  }
};
</script>

<style scoped>
.product-detail-page {
  padding-top: 120px;
  background: #f9f9f9;
  min-height: 100vh;
}

.container {
  max-width: 1100px;
  margin: auto;
  padding: 40px 20px;
}

/* Breadcrumb */
.breadcrumb {
  margin-bottom: 30px;
  font-size: 14px;
  color: #777;
}

.breadcrumb span {
  cursor: pointer;
}

.breadcrumb .active {
  color: #D32F2F;
  font-weight: 600;
}

/* Layout */
.detail-wrapper {
  display: flex;
  gap: 60px;
  flex-wrap: wrap;
  align-items: center;
}

.image-section img {
  width: 100%;
  max-width: 480px;
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.info-section {
  flex: 1;
}

.product-title {
  font-size: 34px;
  margin-bottom: 10px;
}

.product-category {
  font-size: 14px;
  margin-bottom: 20px;
  color: #666;
}

.product-description {
  font-size: 16px;
  margin-bottom: 25px;
  color: #444;
  line-height: 1.6;
}

.product-features {
  list-style: none;
  padding: 0;
  margin-bottom: 30px;
}

.product-features li {
  margin-bottom: 10px;
  font-size: 15px;
}

/* Buttons */
.action-section {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.enquire-btn {
  background: #D32F2F;
  color: white;
  padding: 12px 30px;
  border: none;
  border-radius: 30px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.3s;
}

.enquire-btn:hover {
  background: #a81f1f;
}

.back-btn {
  background: #222;
  color: white;
  padding: 12px 30px;
  border: none;
  border-radius: 30px;
  cursor: pointer;
}

/* Responsive */
@media (max-width: 768px) {
  .detail-wrapper {
    flex-direction: column;
  }
}
</style>