import { createRouter, createWebHistory } from 'vue-router'
import AppHome from '@/views/AppHome.vue'
import AllProducts from '@/views/AllProducts.vue'
import ProductDetail from '@/views/ProductDetail.vue'
import GalleryPage from '@/views/GalleryPage.vue'
import MillGallery from '@/views/MillGallery.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: AppHome
  },
  {
    path: '/all-products',
    name: 'AllProducts',
    component: AllProducts
  },
  {
    path: '/product/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    props: true
  },
  {
    path: '/mill-gallery',
    name: 'MillGallery',
    component: MillGallery
  },
  {
    path: '/gallery',
    name: 'Gallery',
    component: GalleryPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      // Return a promise to allow the page to load before scrolling
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            el: to.hash,
            behavior: 'smooth',
            // Offset for your fixed navbar (80px is usually perfect)
            top: 80, 
          })
        }, 200)
      })
    }
    
    // If there is a saved position (like clicking 'back'), go there
    if (savedPosition) {
      return savedPosition
    }
    
    // Default: scroll to the top of the page
    return { top: 0 }
  }
})

export default router