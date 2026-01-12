<template>
  <div class="about-page">
    <!-- tot el teu contingut -->

    <!-- Botó per tornar a l'inici -->
    <router-link to="/" class="about-btn">
      <img src="/ABOUT.png" alt="Tornar a l'inici" />
    </router-link>
  </div>
</template>

<script setup>
// no cal importació aquí perquè no usem el component (és diferent)
</script>

<style scoped>
/* Reutilitzem el mateix estil que el component per no duplicar */
.about-btn {
  position: fixed;
  bottom: 30px;
  right: 30px;
  z-index: 1000;
  pointer-events: auto;
}

.about-btn img {
  height: 70px;
  filter: drop-shadow(0 4px 10px rgba(0,0,0,0.3));
  transition: all 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.about-btn:hover img {
  transform: scale(1.15) translateY(-4px);
}

@media (max-width: 640px) {
  .about-btn { bottom: 20px; right: 20px; }
  .about-btn img { height: 60px; }
}
</style>