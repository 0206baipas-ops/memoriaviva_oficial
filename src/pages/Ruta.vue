<template>
  <div class="memoria">
    <!-- TÍTOLS (idèntics a somni.vue) -->
    <div class="titles" :class="{ up: titlesUp }">
      <router-link to="/somni" class="title-left" :class="{ actiu: $route.path === '/somni' }">
        <h1>Somni</h1>
      </router-link>
      <router-link to="/memoria" class="title-center" :class="{ actiu: $route.path === '/memoria' }">
        <h1>Memòria</h1>
      </router-link>
      <router-link to="/ruta" class="title-right" :class="{ actiu: $route.path === '/ruta' }">
        <h1>Ruta</h1>
      </router-link>
    </div>

    <!-- INTRO -->
    <transition name="fade">
      <div v-if="showIntro" class="intro">
        <div class="intro-content">
          <img :src="BASE_URL + 'PLAQUES/placa1.png'" class="intro-placa" alt="Placa introductòria" />
          <div class="frase">
            Descobreix els secrets
            <span>més ben guardats</span>
            del Modernisme de Reus
          </div>
        </div>
      </div>
    </transition>

    <!-- MOSAIC -->
    <div class="mosaic" :class="{ visible: !showIntro }">
      <div
        v-for="num in plaqueNumbers"
        :key="num"
        class="cell"
        @click="selected = num"
      >
        <img :src="BASE_URL + `PLAQUES/placa${num}.png`" class="plaqueta" loading="lazy" alt="" />
      </div>
    </div>

    <!-- MODAL -->
    <transition name="modal">
      <div v-if="selected" class="overlay" @click.self="selected = null">
        <div class="modal-final" role="dialog" aria-modal="true">
          <button class="close" @click="selected = null" aria-label="Tancar">×</button>
          <div class="modal-content">
            <!-- LEFT: Títol + descripció -->
            <div class="left-section">
              <h2 class="title">{{ casaActual.nom }}</h2>
              <div class="text" v-html="casaActual.descripcio"></div>
            </div>

            <!-- RIGHT: Carrusel automàtic -->
            <div class="right-section" v-if="casaActual.carpeta && casaActual.imageNames?.length">
              <div class="carousel-container">
                <div class="carousel-main">
                  <img
                    :src="currentCarouselImage"
                    class="carousel-image"
                    :key="currentImageIndex"
                    alt="Imatge de la casa"
                  />
                </div>
                <div class="carousel-dots">
                  <span
                    v-for="(imageName, idx) in casaActual.imageNames"
                    :key="idx"
                    class="dot"
                    :class="{ active: idx === currentImageIndex }"
                    @click="currentImageIndex = idx"
                  ></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </transition>

    <AboutButton />
    <router-link to="/about" class="about-btn">
      <img :src="BASE_URL + 'ABOUT.png'" alt="About" />
    </router-link>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'

const BASE_URL = import.meta.env.BASE_URL // 

const showIntro = ref(true)
const selected = ref(null)
const currentImageIndex = ref(0)
const titlesUp = ref(false)
let carouselInterval = null
const cases = ref([])

onMounted(async () => {
  // Animació títols (igual que a somni.vue)
  if (!sessionStorage.getItem('has-visited')) {
    sessionStorage.setItem('has-visited', 'true')
    setTimeout(() => { titlesUp.value = true }, 3000)
  } else {
    titlesUp.value = true
  }

  // Amaga intro
  setTimeout(() => { showIntro.value = false }, 3500)

  // Carrega JSON
  try {
    const response = await fetch(BASE_URL + 'Llistacases.json')
    if (!response.ok) throw new Error('No s’ha pogut carregar Llistacases.json')
    const data = await response.json()
    cases.value = data
  } catch (error) {
    console.error('Error carregant Llistacases.json:', error)
  }
})

const plaqueNumbers = computed(() => {
  return Array.from({ length: cases.value.length }, (_, i) => i + 2)
})

const casaActual = computed(() => {
  if (!selected.value || cases.value.length === 0) {
    return { nom: '', descripcio: '', carpeta: '', imageNames: [] }
  }
  return cases.value[selected.value - 2] || { nom: '', descripcio: '', carpeta: '', imageNames: [] }
})

const currentCarouselImage = computed(() => {
  if (!casaActual.value.carpeta || !casaActual.value.imageNames?.length) return ''
  const idx = currentImageIndex.value % casaActual.value.imageNames.length
  const fileName = casaActual.value.imageNames[idx]
  return BASE_URL + 'ruta/' + encodeURIComponent(casaActual.value.carpeta) + '/' + encodeURIComponent(fileName)
})

watch(selected, (newVal) => {
  if (newVal && casaActual.value.imageNames?.length > 0) {
    currentImageIndex.value = 0
    clearInterval(carouselInterval)
    carouselInterval = setInterval(() => {
      currentImageIndex.value = (currentImageIndex.value + 1) % casaActual.value.imageNames.length
    }, 4000)
  } else {
    clearInterval(carouselInterval)
  }
})
</script>

<style scoped>
/* Botó About fix */
.about-btn {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
  pointer-events: auto;
}
.about-btn img {
  height: 60px;
  filter: drop-shadow(0 4px 10px rgba(0,0,0,0.3));
  transition: all 0.35s cubic-bezier(0.25, 0.8, 0.25, 1);
}
.about-btn:hover img,
.about-btn:active img {
  transform: scale(1.15) translateY(-4px);
}

.memoria {
  position: fixed;
  inset: 0;
  background: #fff;
  overflow: hidden;
  font-family: 'Georgia', serif;
  z-index: 50;
}

/* TÍTOLS */
.titles {
  position: absolute;
  left: 0; right: 0;
  display: flex;
  justify-content: space-between;
  padding: 0 max(4vw, 16px);
  box-sizing: border-box;
  z-index: 100;
  top: 50%;
  transform: translateY(-50%);
  transition: all 1.4s cubic-bezier(0.25, 0.8, 0.25, 1);
  pointer-events: none;
}
.titles > * { pointer-events: auto; }
.titles.up {
  position: fixed;
  top: 20px;
  transform: none;
}
.titles h1 {
  margin: 0;
  font-size: clamp(32px, 8vw, 56px);
  font-weight: normal;
  color: #000;
  white-space: nowrap;
  opacity: 0;
  animation: fadeIn 1.6s ease forwards;
}
.title-left { animation-delay: 0.3s; }
.title-center { animation-delay: 0.5s; }
.title-right { animation-delay: 0.7s; }
.titles a {
  text-decoration: none;
  position: relative;
}
.titles a.actiu::after {
  content: '';
  position: absolute;
  left: 0; right: 0;
  bottom: 2px;
  height: 3px;
  background: #000;
}
@keyframes fadeIn { to { opacity: 1; } }

/* INTRO */
.intro {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff;
  z-index: 50;
  padding: 20px;
  box-sizing: border-box;
}
.intro-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
  text-align: center;
  max-width: 95vw;
}
.intro-placa {
  width: 80vw;
  max-width: 500px;
}
.frase {
  font-size: clamp(28px, 7vw, 48px);
  line-height: 1.2;
  color: #000;
}
.frase span {
  font-weight: 900;
  font-style: italic;
  color: #c49a00;
  display: block;
  margin: 10px 0;
}

/* MOSAIC TOTALMENT RESPONSIVE */
.mosaic {
  position: absolute;
  top: 120px;
  left: 20px;
  right: 20px;
  bottom: 80px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: clamp(16px, 3vw, 32px);
  padding: 20px 0;
  opacity: 0;
  transition: opacity 1.2s ease 0.6s;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.mosaic::-webkit-scrollbar { display: none; }
.mosaic.visible { opacity: 1; }

.cell {
  cursor: pointer;
  aspect-ratio: 1 / 1;
  padding: 12px;
  margin: -12px;
  touch-action: manipulation;
}
.plaqueta {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transform: scale(1.35);
  transition: transform 0.7s ease;
}
.cell:hover .plaqueta,
.cell:active .plaqueta {
  transform: scale(1.55);
  filter: brightness(1.1);
}

/* MODAL */
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.82);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 16px;
  overflow-y: auto;
}
.modal-final {
  position: relative;
  background: #fff;
  border: 3px solid #000;
  width: 96vw;
  max-width: 1000px;
  max-height: 90vh;
  padding: clamp(20px, 5vw, 50px);
  box-sizing: border-box;
  border-radius: 8px;
  box-shadow: 0 15px 40px rgba(0,0,0,0.4);
  overflow-y: auto;
}
.close {
  position: absolute;
  top: 10px;
  right: 14px;
  background: none;
  border: none;
  font-size: 44px;
  line-height: 1;
  cursor: pointer;
  color: #999;
  z-index: 10;
}
.close:hover { color: #000; }

.modal-content {
  display: flex;
  flex-direction: column;
  gap: clamp(24px, 5vw, 40px);
}
.left-section, .right-section {
  width: 100%;
}
.title {
  font-size: clamp(24px, 6vw, 38px);
  font-weight: 700;
  margin: 0 0 16px;
  line-height: 1.2;
}
.text {
  font-size: clamp(15px, 4vw, 17px);
  line-height: 1.7;
  color: #333;
  text-align: justify;
}

/* Carrusel */
.carousel-container {
  width: 100%;
}
.carousel-main {
  width: 100%;
  height: clamp(220px, 60vw, 420px);
  overflow: hidden;
  border-radius: 8px;
  border: 2px solid rgba(0,0,0,0.1);
  background: #f8f8f8;
}
.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: opacity 0.6s ease;
}
.carousel-dots {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 12px;
}
.dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: rgba(0,0,0,0.25);
  transition: all 0.3s;
}
.dot.active { background: #000; transform: scale(1.3); }

/* Transicions */
.fade-enter-active, .fade-leave-active { transition: opacity 0.9s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.modal-enter-active, .modal-leave-active { transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1); }
.modal-enter-from, .modal-leave-to { opacity: 0; transform: scale(0.92); }

/* Millor experiència en mòbil */
@media (min-width: 768px) {
  .intro-content {
    flex-direction: row;
    text-align: left;
    gap: 5vw;
  }
  .intro-placa { width: 45vw; max-width: 600px; }
  .modal-content { flex-direction: row; }
  .left-section, .right-section { flex: 1; }
  .mosaic { grid-template-columns: repeat(5, 1fr); gap: 36px; }
}
</style>