<script lang="ts" setup>
import { ref } from 'vue'
import Services from '../components/services.vue'

const servicesSection = ref<HTMLElement | null>(null)

function scrollToServices() {
  servicesSection.value?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section class="home">
    <!-- Hero Section -->
    <div class="hero">
      <h1>Welcome to Ad Services</h1>
      <p>Your partner in digital and print advertising.</p>
      <button @click="scrollToServices">
        Discover our services
      </button>
    </div>

    <!-- Services Section -->
    <section ref="servicesSection" class="services">
      <div>
        <Services />
      </div>
    </section>

    <!-- About Section -->
    <section class="about">
      <h2>About us</h2>
      <p>
        We are a modern advertising agency specializing in comprehensive solutions in digital and print advertising.
        We support companies at every stage of building their image — from design, through production, to final implementation.
        Our mission is to create materials that not only attract attention but also strengthen brand recognition and help achieve real business goals.
        With experience, creativity, and the use of the latest technologies, we deliver products and services at the highest level.
        We believe that good advertising is a combination of aesthetics, functionality, and strategy — which is why we approach each project individually, paying attention to every detail.
        We collaborate with both small companies and large enterprises, offering solutions tailored to their needs and budgets.
      </p>
    </section>
    <!-- Clients Section -->
    <section class="clients">
      <h2>Our</h2>
      <p class="subtitle">
        They trusted us — both major brands and local businesses:
      </p>
      <!-- Nie wiedziale czy dodawac jakiś konkretnych klientów więc sa  po prostu przykłady -->
      <!-- I też te wykomentowane linie są na ewentualne logo klienta -->
      <div class="client-grid">
        <a class="client-logo" href="https://youtube.com" target="_blank" rel="noopener">
          <!-- <img src="/src/assets/logos/pobrany plik.png" alt="Firma A" /> -->
          <span>Firma A</span>
        </a>

        <a class="client-logo" href="https://firma-b.pl" target="_blank" rel="noopener">
          <!-- <img src="/src/assets/logos/firma-b.png" alt="Firma B" /> -->
          <span>Firma B</span>
        </a>

        <a class="client-logo" href="https://studioxyz.pl" target="_blank" rel="noopener">
          <!-- <img src="/src/assets/logos/studio-xyz.png" alt="Studio XYZ" /> -->
          <span>Studio XYZ</span>
        </a>

        <a class="client-logo" href="https://printmax.pl" target="_blank" rel="noopener">
          <!-- <img src="/src/assets/logos/printmax.png" alt="PrintMax" /> -->
          <span>PrintMax</span>
        </a>

        <a class="client-logo" href="https://megaads.pl" target="_blank" rel="noopener">
          <!-- <img src="/src/assets/logos/megaads.png" alt="MegaAds" /> -->
          <span>MegaAds</span>
        </a>

        <a class="client-logo" href="https://localshop.pl" target="_blank" rel="noopener">
          <!-- <img src="/src/assets/logos/localshop.png" alt="LocalShop" /> -->
          <span>LocalShop</span>
        </a>
      </div>
    </section>
    <!-- Contact Info -->
    <section class="contact">
      <h2>Contact</h2>
      <div class="contact-box">
        <form>
          <input type="text" placeholder="Name and surname" required>
          <input type="email" placeholder="e-mail adress" required>
          <textarea placeholder="Your message" required />
          <button type="submit">
            Send Message
          </button>
        </form>

        <div class="info">
          <h3>Contact info</h3>
          <p><strong>Email:</strong> contact@adservices.com</p>
          <p><strong>Phone number:</strong> +48 555 444 333</p>
          <p><strong>Adress:</strong> Detroit, ul. Advertising 12</p>
        </div>
      </div>
    </section>
  </section>
</template>
