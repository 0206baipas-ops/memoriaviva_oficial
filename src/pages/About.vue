<template>
  <div class="about-page">
    <!-- Contingut -->
    <div class="about-content">
      <h2>Memòria Viva</h2>
      <p class="lead">
        Una experiència digital immersiva que explora la transformació de Reus<br>
        a través del seu patrimoni modernista.
      </p>

      <section class="section">
        <h3>El que volem aconseguir</h3>
        <p>
          Aquest projecte neix amb la voluntat de reviure la memòria urbana de Reus des d’una mirada contemporània.
          El Modernisme no és només pedra i ornament: és emoció, temps i transformació.
          Aquí el passat i el present es troben, es fonen i dialoguen constantment.
        </p>
        <p>
          L’usuari no és un simple espectador: amb cada gest, cada clic, cada moviment del cursor,
          activa fragments de la història, fa aparèixer records i els deixa desaparèixer de nou.
          La ciutat respira a través teu.
        </p>
      </section>

      <section class="section">
        <h3>Com ho fem</h3>
        <p>
          Vue.js és l’estructura invisible. GSAP dona vida a les transicions i dissolucions.
          Els fitxers JSON contenen la memòria de cada edifici.
          La intel·ligència artificial anima fotografies centenàries.
          Tot plegat es converteix en una peça de net art on tecnologia i poesia van de la mà.
        </p>
      </section>

      <section class="section">
        <h3>Què volem transmetre</h3>
        <p>
          Que la memòria no és estàtica. Que el record es transforma amb el temps i amb la mirada de qui l’observa.
          Que la tecnologia pot ser un instrument poètic per reconnectar-nos amb el que vam ser.
        </p>
        <p class="quote">
          Reus modernista no és només un passat que contemplem:<br>
          és un present que habitem quan el fem reviure.
        </p>
      </section>

      <footer class="about-footer">
        <p>Reus, 2025</p>
        <p>Projecte creat amb ♥ per Oriol Vendrell i Paula Baiges</p>
      </footer>
    </div>

    <!-- BOTÓ QUE TORNA ENR ENRERE (mateix estil que a tot arreu) -->
    <button @click="goBack" class="about-btn">
      <img src="/ABOUT.png" alt="Tornar" />
    </button>
  </div>
</template>

<script setup>
const goBack = () => {
  if (window.history.length > 1) {
    window.history.back()
  } else {
    // Si per alguna raó no hi ha històric (accés directe), va a l'inici
    window.location.href = '/'
  }
}
</script>

<style scoped>
.about-page {
  position: fixed;
  inset: 0;
  background: #fff;
  font-family: 'Georgia', serif;
  color: #111;
  overflow-y: auto;
  padding: 60px 0;
}

.about-content {
  max-width: 780px;
  margin: 0 auto;
  padding: 0 40px;
  line-height: 1.75;
  font-size: 18px;
}

h2 { font-size: 48px; text-align: center; margin-bottom: 20px; }
.lead { font-size: 24px; text-align: center; margin: 0 0 70px; color: #333; font-style: italic; }
.section { margin-bottom: 70px; }
h3 { font-size: 28px; margin: 0 0 28px; }
.quote { font-size: 26px; font-style: italic; text-align: center; margin: 60px 0; padding: 40px 20px; color: #c49a00; line-height: 1.5; }
.about-footer { text-align: center; font-size: 17px; color: #666; margin-top: 100px; padding-top: 40px; border-top: 1px solid #ddd; }

/* BOTÓ IGUAL QUE A SOMNI / MEMÒRIA / RUTA */
.about-btn {
  position: fixed;
  bottom: 30px;
  right: 30px;
  z-index: 1000;
  background: none;
  border: none;
  cursor: pointer;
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
@media (max-width: 640px) {
  .about-content { padding: 0 24px; }
  h2 { font-size: 40px; }
  .lead { font-size: 20px; }
  .about-btn { bottom: 20px; right: 20px; }
  .about-btn img { height: 60px; }
}
</style>