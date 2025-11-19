<script lang="ts" setup></script>

<template>
  <section class="services">
    <h2>Our Services</h2>
    <div class="cards">
      <div class="card">
        Digital Advertising
      </div>
      <div class="card">
        Print Media
      </div>
      <div class="card">
        Outdoor Banners
      </div>
      <div class="card">
        Branding & Design
      </div>
    </div>
  </section>
</template>

<style scoped>
.services {
  padding: 2rem;
  text-align: center;
}
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
}
.card {
  background: #e5e7eb;
  padding: 2rem;
  width: 200px;
  text-align: center;
  border-radius: 8px;
  font-weight: bold;
  transition: transform 0.2s;
}
.card:hover {
  transform: translateY(-5px);
}
</style>
