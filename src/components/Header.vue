<template>
  <header class="topbar">
  <div class="topbar-inner">
    <div class="topbar-left">
      <span class="brand-title">Receitas</span>
      <!-- <nav class="desktop-nav">
        <a href="#">Home</a>
        <a href="#">Receitas</a>
        <a href="#">Sobre</a> 
      </nav> -->
    </div>

    <!-- <div class="topbar-right">
      <Button text rounded icon="pi pi-heart" severity="secondary" />
      <div class="notif-wrap">
        <Button text rounded icon="pi pi-bell" severity="secondary" />
        <div class="notif-dot">3</div>
      </div>

      <Avatar image="https://i.pravatar.cc/150?img=3" shape="circle" size="large" />
    </div> -->
  </div>
</header>
</template>
<script setup>
import Button from 'primevue/button'
import Avatar from 'primevue/avatar'

</script>
<style scoped>


.topbar {
  position: sticky;
  top: 0;
  z-index: 1000;
  background: #f7f9fb;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.topbar-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  height: 72px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.topbar-left {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.brand-title {
  font-size: 24px;
  font-weight: 700;
  color: #0058be;
  letter-spacing: -0.01em;
}

.desktop-nav {
  display: none;
  gap: 1.5rem;
  align-items: center;
}

@media (min-width: 768px) {
  .desktop-nav {
    display: flex;
  }
}

.nav-link {
  color: #424754;
  text-decoration: none;
  font-size: 1rem;
  transition: color 0.3s ease;
}

.nav-link:hover {
  color: var(--p-primary-color);
}

.nav-link.active {
  color: var(--p-primary-color);
  font-weight: 600;
}


.topbar-right {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.notif-wrap {
  position: relative;
}

.notif-dot {
  position: absolute;
  top: -5px;
  right: -5px;
  background: #dc2626;
  color: #fff;
  font-size: 0.75rem;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}


</style>