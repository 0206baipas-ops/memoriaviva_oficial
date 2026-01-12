<template>
  <!-- Intro pantalla completa (només primera vegada) -->
  <div v-if="showIntro" class="intro-fullscreen" @click="hideIntro">
    <p class="intro-text">
      Una passejada visual per la memòria de Reus: imatges i vídeos que parlen del passat.
    </p>
  </div>

  <!-- TÍTOLS FIXES A DALT DES DEL PRIMER MOMENT (igual que Somni.vue però sense animació de pujada) -->
  <div class="titles">
    <router-link
      to="/somni"
      class="title-left"
      :class="{ actiu: $route.path === '/somni' }"
    >
      <h1>Somni</h1>
    </router-link>
    <router-link
      to="/memoria"
      class="title-center"
      :class="{ actiu: $route.path === '/memoria' }"
    >
      <h1>Memòria</h1>
    </router-link>
    <router-link
      to="/ruta"
      class="title-right"
      :class="{ actiu: $route.path === '/ruta' }"
    >
      <h1>Ruta</h1>
    </router-link>
  </div>

  <!-- Barra de parades -->
  <div class="parades-bar">
    <div class="parades-scroll">
      <div
        v-for="(lloc, idx) in llocs"
        :key="idx"
        class="parade-thumbnail"
        :class="{ active: idx === currentLlocIndex }"
        :style="{ backgroundColor: idx === currentLlocIndex ? lloc.color : 'transparent' }"
        @click="selectLloc(idx)"
      >
        <img :src="lloc.image" :alt="lloc.nom" class="thumbnail-image" />
        <div class="thumbnail-label">{{ lloc.nom }}</div>
      </div>
    </div>
  </div>

  <!-- Contingut principal -->
  <div class="memoria">
    <div class="main-container" :style="{ backgroundColor: getCurrentColor() }">
      <div class="content-wrapper">
        <!-- Vídeo o imatge central -->
        <div class="central-media">
          <video
            v-if="currentMedia && currentMedia.type === 'video'"
            :src="currentMediaSrc"
            class="central-video"
            autoplay
            muted
            playsinline
            controls
            @ended="onVideoEnded"
          />
          <img
            v-else-if="currentMedia"
            :src="currentMediaSrc"
            class="central-image"
            alt=""
          />
        </div>

        <!-- Galeria lateral -->
        <div class="side-images" v-if="sideImages.length > 0">
          <div class="side-scroll">
            <!-- A la galeria lateral -->
            <img
              v-for="(media, idx) in sideImages"
              :key="idx"
              :src="BASE_URL + 'somni/' + encodeURIComponent(llocs[currentLlocIndex].carpeta) + '/' + media.name"
              class="side-image"
              alt=""
              @click="currentMediaIndex = idx"
              :class="{ active: currentMediaIndex === idx }"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
  <AboutButton />
  <!-- Al template, per l'about-btn -->
  <router-link to="/about" class="about-btn">
    <img :src="BASE_URL + 'ABOUT.png'" alt="About" />
  </router-link>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue'

const BASE_URL = import.meta.env.BASE_URL

const llocs = ref([])
const currentLlocIndex = ref(0)
const currentMediaIndex = ref(0)
const autoplayInterval = ref(null)
const showIntro = ref(true)

async function loadLlistamemoria() {
  try {
    const response = await fetch(BASE_URL + 'Llistamemoria.json')
    if (!response.ok) throw new Error('No s’ha pogut carregar Llistamemoria.json')
    const data = await response.json()
    llocs.value = data.map(lloc => {
      const llocCopy = { ...lloc }
      const videoIndex = llocCopy.media.findIndex(m => m.type === 'video')
      if (videoIndex !== -1) {
        const video = llocCopy.media.splice(videoIndex, 1)[0]
        llocCopy.media.unshift(video)
      }
      const firstImage = llocCopy.media.find(m => m.type === 'image') || llocCopy.media[0]
      if (firstImage) {
        llocCopy.image = BASE_URL + 'somni/' + encodeURIComponent(llocCopy.carpeta) + '/' + firstImage.name
      }
      return llocCopy
    })
  } catch (err) {
    console.error('Error carregant Llistamemoria.json:', err)
  }
}

function hideIntro() {
  showIntro.value = false
  localStorage.setItem('memoriaIntroSeen', 'true')
}

const currentMedia = computed(() => llocs.value[currentLlocIndex.value]?.media?.[currentMediaIndex.value] || null)

const currentMediaSrc = computed(() => {
  const media = currentMedia.value
  if (!media) return ''
  return BASE_URL + 'somni/' + encodeURIComponent(llocs.value[currentLlocIndex.value].carpeta) + '/' + media.name
})

const sideImages = computed(() => {
  const lloc = llocs.value[currentLlocIndex.value]
  if (!lloc?.media) return []
  const hasVideo = lloc.media.some(m => m.type === 'video')
  return hasVideo
    ? lloc.media.filter(m => m.type === 'image')
    : lloc.media.filter((_, i) => i !== currentMediaIndex.value)
})

function getCurrentColor() {
  return llocs.value[currentLlocIndex.value]?.color || '#ece1c4'
}

function selectLloc(idx) {
  currentLlocIndex.value = idx
  currentMediaIndex.value = 0
  startAutoplay()
}

function onVideoEnded() {
  const lloc = llocs.value[currentLlocIndex.value]
  if (currentMediaIndex.value + 1 < lloc.media.length) {
    currentMediaIndex.value++
  } else if (currentLlocIndex.value < llocs.value.length - 1) {
    currentLlocIndex.value++
    currentMediaIndex.value = 0
  } else {
    currentLlocIndex.value = 0
    currentMediaIndex.value = 0
  }
}

function startAutoplay() {
  stopAutoplay()
  if (currentMedia.value?.type !== 'video') {
    autoplayInterval.value = setInterval(() => {
      const lloc = llocs.value[currentLlocIndex.value]
      if (currentMediaIndex.value < lloc.media.length - 1) {
        currentMediaIndex.value++
      } else if (currentLlocIndex.value < llocs.value.length - 1) {
        currentLlocIndex.value++
        currentMediaIndex.value = 0
      } else {
        currentLlocIndex.value = 0
        currentMediaIndex.value = 0
      }
    }, 4000)
  }
}

function stopAutoplay() {
  if (autoplayInterval.value) {
    clearInterval(autoplayInterval.value)
    autoplayInterval.value = null
  }
}

watch(currentMedia, (media) => {
  if (media?.type === 'video') stopAutoplay()
  else startAutoplay()
}, { immediate: true })

onMounted(async () => {
  await loadLlistamemoria()

  // Intro pròpia de Memòria
  if (localStorage.getItem('memoriaIntroSeen') === 'true') {
    showIntro.value = false
  } else {
    setTimeout(() => {
      showIntro.value = false
      localStorage.setItem('memoriaIntroSeen', 'true')
    }, 4000)
  }
})
</script>

<style scoped>
* { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Georgia', serif; }

/* ==================== TÍTOLS FIXES A DALT (sense cap animació de pujada) ==================== */
.titles {
  position: fixed;
  top: 40px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  padding: 0 max(5vw, 20px);
  z-index: 30;
  pointer-events: none;
}
.titles > * { pointer-events: auto; }

.titles h1 {
  margin: 0;
  font-size: clamp(36px, 6.5vw, 58px);
  font-weight: normal;
  color: black;
  white-space: nowrap;
  opacity: 0;
  animation: fadeIn 1.6s ease forwards;
}
.title-left   { animation-delay: 0.3s; }
.title-center { animation-delay: 0.5s; }
.title-right  { animation-delay: 0.7s; }

.titles a {
  text-decoration: none;
  color: black;
  position: relative;
}
.titles a.actiu::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: 4px;
  height: 3px;
  background: black;
}

@keyframes fadeIn { to { opacity: 1; } }

/* ==================== RESTA DEL CSS (100 % igual que abans) ==================== */
.intro-fullscreen {
  position: fixed;
  inset: 0;
  background: rgba(255,255,255,0.98);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  cursor: pointer;
}
.intro-text {
  font-size: clamp(28px, 6vw, 52px);
  font-style: italic;
  text-align: center;
  padding: 40px;
  color: #333;
  max-width: 90%;
  line-height: 1.4;
  opacity: 0;
  animation: fadeInText 2s ease forwards 0.5s;
}
@keyframes fadeInText { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }

.parades-bar {
  position: fixed;
  top: 140px;
  left: 0; right: 0;
  height: 160px;
  background: white;
  border-bottom: 1px solid #e0e0e0;
  z-index: 90;
  overflow: hidden;
}
.parades-scroll {
  display: flex;
  gap: 20px;
  padding: 15px 60px;
  height: 100%;
  overflow-x: auto;
  align-items: flex-start;
}
.parades-scroll::-webkit-scrollbar { display: none; }
.parade-thumbnail {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  flex-shrink: 0;
  min-width: 100px;
  padding: 12px;
  border-radius: 6px;
  transition: transform .18s ease, box-shadow .18s ease;
}
.parade-thumbnail.active { transform: translateY(-4px); box-shadow: 0 6px 20px rgba(0,0,0,.08); }
.parade-thumbnail:hover { transform: translateY(-2px); }
.thumbnail-image { width: 100px; height: 75px; object-fit: cover; border-radius: 6px; }
.thumbnail-label { font-size: 11px; text-align: center; font-weight: 600; max-width: 100px; color: #333; }

.memoria { padding-top: 300px; min-height: 100vh; background: white; }
.main-container {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 60px 40px;
  transition: background-color .4s ease;
  overflow: hidden;
}
.content-wrapper {
  display: flex;
  gap: 30px;
  width: 100%;
  max-width: 1400px;
  align-items: center;
}
.central-media {
  flex: 1;
  max-height: 700px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0,0,0,.03);
  border-radius: 10px;
  overflow: hidden;
}
.central-video, .central-image { width: 100%; height: 100%; object-fit: contain; }
.side-images {
  width: 300px;
  max-height: 700px;
  overflow-y: auto;
  padding-right: 10px;
}
.side-scroll { display: flex; flex-direction: column; gap: 12px; }
.side-image {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 8px;
  cursor: pointer;
  opacity: .7;
  transition: opacity .3s ease, transform .2s ease;
}
.side-image:hover, .side-image.active { opacity: 1; transform: scale(1.03); }

.about-btn {
  position: fixed;
  bottom: 30px;     /* distància des de baix */
  right: 30px;      /* distància des des de la dreta */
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

/* Responsive */
@media (max-width: 1024px) {
  .content-wrapper { flex-direction: column; gap: 20px; }
  .side-images { width: 100%; max-height: 300px; }
  .side-scroll { flex-direction: row; overflow-x: auto; }
  .side-image { width: 180px; height: 120px; flex-shrink: 0; }
}
@media (max-width: 768px) {
  .main-container { padding: 30px; }
  .central-media { max-height: 500px; }
}
</style>