<template>
  <div id="app">
    <AppNavbar />

    <router-view />

    <TheFooter />
  </div>
</template>

<script>
import AppNavbar from './components/AppNavbar.vue'
import TheFooter from './components/TheFooter.vue'

export default {
  name: 'App',
  components: {
    AppNavbar,
    TheFooter
  }
}
</script>

<style>
/* Smooth scrolling for the whole website */
html {
  scroll-behavior: smooth;
}
body {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}
</style>