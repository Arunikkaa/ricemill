<template>
  <div class="home-view">
    <HeroSlider />
    <OurStory />
    <AppJourney />
    <LeadershipSection />
    <ScaleSection />
    <ProductGallery />
    <BrandShowcase />
    <BranchesApp />
  </div>
</template>

<script>
// Use @ to point to your src directory
import HeroSlider from '@/components/HeroSlider.vue'
import OurStory from "@/components/OurStory.vue"
import AppJourney from "@/components/AppJourney.vue"
import LeadershipSection from '@/components/LeadershipSection.vue'
import ScaleSection from '@/components/ScaleSection.vue'
import ProductGallery from '@/components/ProductGallery.vue'
import BrandShowcase from '@/components/BrandShowcase.vue'
import BranchesApp from '@/components/BranchesApp.vue'

export default {
  name: 'AppHome',
  components: {
    HeroSlider,
    OurStory,
    AppJourney,
    LeadershipSection,
    ScaleSection,
    ProductGallery,
    BrandShowcase,
    BranchesApp
  }
}
</script>