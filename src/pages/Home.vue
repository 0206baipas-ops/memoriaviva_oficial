<template>
  <div class="page">
    <header class="navbar">
      <router-link to="/" class="active">Somni</router-link>
      <router-link to="/memoria">Memòria</router-link>
      <router-link to="/ruta">Ruta</router-link>
    </header>

    <p class="text">
      On el passat es desperta i el present es dissol: benvingut al somni modernista.
    </p>

    <div class="grid"></div>
  </div>
</template>

<style scoped>
.page {
  height: 100vh;
  background: #f4f4f4;
  display: flex;
  flex-direction: column;
  font-family: Georgia, serif;
  color: #333;
}

.navbar {
  display: flex;
  justify-content: center;
  gap: 120px;
  padding: 50px 0 30px;
  font-size: 38px;
  font-weight: 300;
}

.navbar a {
  color: #999;
  text-decoration: none;
  position: relative;
}

.navbar a.active {
  color: black;
}

.navbar a.active::after {
  content: '';
  position: absolute;
  bottom: -12px;
  left: 0;
  width: 100%;
  height: 3px;
  background: black;
}

.text {
  text-align: center;
  font-size: 26px;
  line-height: 1.5;
  margin: 40px auto;
  max-width: 900px;
  color: #444;
}

.grid {
  flex: 1;
  background: #ddd;
  margin: 0 40px 40px;
  border: 30px solid #ddd;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}
</style>