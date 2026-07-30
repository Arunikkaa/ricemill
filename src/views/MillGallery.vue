<template>
  <div class="mill-gallery">

    <div class="header">
      <h1>Inside Our Rice Mill</h1>
      <p>Explore our modern machinery, operations and infrastructure</p>
    </div>

    <!-- Machinery -->
    <section class="section">
      <h2>Machinery & Technology</h2>

      <div class="grid">
        <div class="card" v-for="item in machinery" :key="item.title">
          <img :src="item.img" />
          <p>{{ item.title }}</p>
        </div>
      </div>
    </section>

    <!-- Processing -->
    <section class="section">
      <h2>Rice Processing Operations</h2>

      <div class="grid">
        <div class="card" v-for="item in processing" :key="item.title">
          <img :src="item.img" />
          <p>{{ item.title }}</p>
        </div>
      </div>
    </section>

    <!-- Packaging -->
    <section class="section">
      <h2>Packaging & Storage</h2>

      <div class="grid">
        <div class="card" v-for="item in packaging" :key="item.title">
          <img :src="item.img" />
          <p>{{ item.title }}</p>
        </div>
      </div>
    </section>

    <!-- Distribution -->
    <section class="section">
      <h2>Distribution & Logistics</h2>

      <div class="grid">
        <div class="card" v-for="item in distribution" :key="item.title">
          <img :src="item.img" />
          <p>{{ item.title }}</p>
        </div>
      </div>
    </section>

  </div>
</template>

<script>
export default {

data() {
return {

machinery: [

{
title:"Color Sorter Machine",
img:"https://images.unsplash.com/photo-1581092335397-9583eb92d232"
},

{
title:"Rice Polishing Machine",
img:"https://images.unsplash.com/photo-1581093588401-22c0b1d4c5c6"
},

{
title:"Grading Machine",
img:"https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc"
}

],

processing: [

{
title:"Rice Cleaning Process",
img:"https://images.unsplash.com/photo-1627637822439-bf3c7feb21e4"
},

{
title:"Sorting Process",
img:"https://images.unsplash.com/photo-1627485937980-221c88ac04c4"
},

{
title:"Quality Inspection",
img:"https://images.unsplash.com/photo-1621588893953-6b88c9b2986b"
}

],

packaging: [

{
title:"Automatic Packing Machine",
img:"https://images.unsplash.com/photo-1581093458791-9f3c3900c8c9"
},

{
title:"Rice Bag Packaging",
img:"https://images.unsplash.com/photo-1600488999690-84edc0b3b6c3"
},

{
title:"Warehouse Storage",
img:"https://images.unsplash.com/photo-1565610222536-ef125c59da2e"
}

],

distribution: [

{
title:"Rice Bags Loading",
img:"https://images.unsplash.com/photo-1598515214211-89d3c73ae83b"
},

{
title:"Truck Dispatch",
img:"https://images.unsplash.com/photo-1601584115197-04ecc0da31d7"
}

]

}

}

}
</script>

<style scoped>

.mill-gallery{
padding-top:120px;
padding-bottom:80px;
max-width:1200px;
margin:auto;
}

.header{
text-align:center;
margin-bottom:60px;
}

.header h1{
font-size:38px;
color:#D32F2F;
}

.header p{
color:#666;
margin-top:10px;
}

.section{
margin-bottom:60px;
}

.section h2{
margin-bottom:20px;
color:#333;
}

.grid{
display:grid;
grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
gap:25px;
}

.card{
background:white;
border-radius:10px;
overflow:hidden;
box-shadow:0 5px 15px rgba(0,0,0,0.1);
transition:0.3s;
}

.card:hover{
transform:translateY(-6px);
}

.card img{
width:100%;
height:200px;
object-fit:cover;
}

.card p{
padding:12px;
text-align:center;
font-weight:600;
}

</style>