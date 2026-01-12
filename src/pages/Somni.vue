<template>
  <div class="somni" ref="somni">
    <div class="titles" ref="titles">
      <router-link to="/somni" class="title-left">
        <h1>Somni</h1>
      </router-link>
      <router-link to="/memoria" class="title-center">
        <h1>Memòria</h1>
      </router-link>
      <router-link to="/ruta" class="title-right">
        <h1>Ruta</h1>
      </router-link>
    </div>

    <div class="central-text" ref="centralText">
      On el passat es desperta i el present es dissol:<br />
      benvingut al somni modernista.
    </div>

    <div class="masonry">
      <img
        v-for="(src, index) in displayedImages"
        :key="index"
        :src="src"
        class="masonry-item"
        loading="lazy"
        @mouseenter="hovered = index"
        @mouseleave="hovered = null"
        :class="{
          active: hovered === index,
          neighbor: hovered !== null && isNeighbor(index, hovered)
        }"
      />
    </div>
  </div>
<AboutButton />
<router-link to="/about" class="about-btn">
  <img :src="BASE_URL + 'ABOUT.png'" alt="About" />
</router-link>

</template>

<script setup>
  
import { ref, onMounted, nextTick, watch } from 'vue'
import { gsap } from 'gsap'

const BASE_URL = import.meta.env.BASE_URL // <-- afegit

const hovered = ref(null)
const titles = ref(null)
const centralText = ref(null)

const iconaImages = [
  BASE_URL + 'icona/1.jpg',
  BASE_URL + 'icona/2.jpg',
  BASE_URL + 'icona/3.jpg',
  BASE_URL + 'icona/4.jpg',
  BASE_URL + 'icona/5.jpg.webp',
  BASE_URL + 'icona/6.JPG',
  BASE_URL + 'icona/7.jpg',
  BASE_URL + 'icona/8.JPG',
  BASE_URL + 'icona/9.jpeg',
  BASE_URL + 'icona/10.jpg.webp',
  BASE_URL + 'icona/11.jpg.webp',
  BASE_URL + 'icona/12.jpg.webp',
  BASE_URL + 'icona/13.JPG',
  BASE_URL + 'icona/14.JPG',
  BASE_URL + 'icona/15.JPG',
  BASE_URL + 'icona/16.png',
  BASE_URL + 'icona/17.jpeg',
  BASE_URL + 'icona/18.jpg',
  BASE_URL + 'icona/19.jpg',
  BASE_URL + 'icona/20.jpg.avif',
  BASE_URL + 'icona/21.jpg',
  BASE_URL + 'icona/22.jpg',
  BASE_URL + 'icona/23.jpg',
  BASE_URL + 'icona/24.jpg',
  BASE_URL + 'icona/25.jpg',
  BASE_URL + 'icona/26.jpg',
  BASE_URL + 'icona/27.jpeg'
]


const displayedImages = ref([])

const generateImages = () => {
  const list = []
  for (let i = 0; i < 60; i++) {
    const copy = [...iconaImages].sort(() => Math.random() - 0.5)
    list.push(...copy)
  }
  displayedImages.value = list
}

const isNeighbor = (a, b) => {
  if (a === b) return false
  const diff = Math.abs(a - b)
  return diff <= 8 || (diff >= 18 && diff <= 35)
}

// === ANIMACIÓ D'ENTRADA (idèntica a la teva) ===
onMounted(() => {
  generateImages()

  if (sessionStorage.getItem('has-visited')) {
    // Usuari recurrent → tot visible directament
    gsap.set(titles.value, { position: 'fixed', top: '40px', yPercent: 0 })
    gsap.set('.titles h1', { opacity: 1 })
    gsap.set(centralText.value, { opacity: 1 })
  } else {
    sessionStorage.setItem('has-visited', 'true')

    const tl = gsap.timeline()

    // 3 segons d'espera + pujada dels títols
    tl.to(titles.value, {
      yPercent: -100,
      top: '40px',
      duration: 1.4,
      ease: 'cubic-bezier(0.25, 0.8, 0.25, 1)',
      onComplete: () => gsap.set(titles.value, { position: 'fixed', transform: 'none' })
    }, 3)

    // Fade-in seqüencial dels títols
    gsap.set('.titles h1', { opacity: 0 })
    gsap.to('.title-left h1',   { opacity: 1, duration: 1.6 }, 3.3)
    gsap.to('.title-center h1', { opacity: 1, duration: 1.6 }, 3.5)
    gsap.to('.title-right h1',   { opacity: 1, duration: 1.6 }, 3.7)

    // Text central
    gsap.to(centralText.value, { opacity: 1, duration: 1.2, ease: 'power1.out' }, 4.4)
  }

  // === HOVER AMB GSAP (la part que fallava abans) ===
  // Forçem GSAP a animar l'opacitat amb "force3D" i "autoRound" per màxima fiabilitat
  watch(hovered, () => {
    gsap.killTweensOf('.masonry-item') // matem qualsevol animació anterior

    if (hovered.value === null) {
      gsap.to('.masonry-item', { opacity: 0, duration: 0.5, ease: 'power2.out' })
    } else {
      gsap.to('.masonry-item.active',    { opacity: 1,    duration: 0.5, ease: 'power2.out' })
      gsap.to('.masonry-item.neighbor',  { opacity: 0.08, duration: 0.5, ease: 'power2.out' })
      gsap.to('.masonry-item:not(.active):not(.neighbor)', { opacity: 0, duration: 0.5, ease: 'power2.out' })
    }
  }, { flush: 'post' }) // <--- AQUESTA LÍNIA ÉS LA CLAVE!
})
</script>

<style scoped>
  .about-btn {
  position: fixed;
  bottom: 30px;     /* distància des de baix */
  right: 30px;      /* distància des de la dreta */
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

.somni { position: fixed; inset: 0; background: white; overflow: hidden; font-family: 'Georgia', serif; }

.titles {
  position: absolute; left: 0; right: 0; display: flex; justify-content: space-between;
  padding: 0 max(5vw, 20px); box-sizing: border-box; z-index: 30;
  top: 50%; transform: translateY(-50%); pointer-events: none;
}
.titles > * { pointer-events: auto; }

.titles h1 {
  margin: 0; font-size: clamp(36px, 6.5vw, 58px); font-weight: normal;
  color: black; white-space: nowrap;
}

.titles a { text-decoration: none; color: black; position: relative; }
.titles a.actiu::after { content: ''; position: absolute; left: 0; right: 0; bottom: 4px; height: 3px; background: black; }

.central-text {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  font-size: clamp(20px, 4vw, 28px); line-height: 1.5; text-align: center;
  color: black; pointer-events: none; z-index: 10; opacity: 0;
}

.masonry {
  position: fixed; inset: 0; display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  grid-auto-rows: 10px; grid-auto-flow: dense; gap: 0; height: 100vh; overflow: hidden; z-index: 5;
}

.masonry-item {
  width: 100%; height: 100%; object-fit: cover;
  opacity: 0;
  will-change: opacity;               /* important per GSAP */
  transform: translateZ(0);           /* forçem GPU */
}

/* mateixes mides que abans */
.masonry-item:nth-child(6n+1) { grid-row: span 15; }
.masonry-item:nth-child(6n+2) { grid-row: span 12; }
.masonry-item:nth-child(6n+3) { grid-row: span 18; }
.masonry-item:nth-child(6n+4) { grid-row: span 10; }
.masonry-item:nth-child(6n+5) { grid-row: span 14; }
.masonry-item:nth-child(6n)   { grid-row: span 16; }

/* responsive igual */
@media (min-width: 1600px) { .masonry { grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); } }
@media (min-width: 1400px) and (max-width: 1599px) { .masonry { grid-template-columns: repeat(auto-fill, minmax(210px, 1fr)); } }
@media (max-width: 1200px) { .masonry { grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); } }
@media (max-width: 900px)  { .masonry { grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); } }
@media (max-width: 600px)  { .masonry { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); } }
@media (max-width: 400px)  { .masonry { grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); } }
</style>