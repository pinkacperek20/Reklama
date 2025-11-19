<script lang="ts" setup>
import { ref } from 'vue'

const servicesSection = ref<HTMLElement | null>(null)

function scrollToServices() {
  servicesSection.value?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <section class="home">
    <!-- Hero Section -->
    <div class="hero">
      <h1>Witamy w Ad Services</h1>
      <p>Twój partner w reklamie cyfrowej i drukowanej.</p>
      <button @click="scrollToServices">
        Poznaj nasze usługi
      </button>
    </div>

    <!-- Services Section -->
    <section ref="servicesSection" class="services">
      <h2>Nasze usługi</h2>
      <div class="cards">
        <router-link class="card card-digital" to="/business-cards">
          Wizytówki
        </router-link>
        <router-link class="card card-printing" to="/printing">
          Poligrafia
        </router-link>
        <router-link class="card card-large" to="/large-format">
          Druki wielkoformatowe
        </router-link>
        <div class="card card-branding">
          Branding i projektowanie
        </div>
      </div>
    </section>

    <!-- About Section -->
    <section class="about">
      <h2>O nas</h2>
      <p>
        Jesteśmy agencją reklamową oferującą kompleksowe usługi w zakresie reklamy
        cyfrowej i drukowanej. Pomagamy firmom budować widoczność i rozpoznawalność
        dzięki kreatywnym projektom i profesjonalnym materiałom.
      </p>
    </section>
    <!-- Clients Section -->
    <section class="clients">
      <h2>Nasi klienci</h2>
      <p class="subtitle">
        Zaufali nam zarówno duże marki, jak i lokalne firmy:
      </p>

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
    <!-- Contact Section -->
    <section class="contact">
      <h2>Kontakt</h2>
      <div class="contact-box">
        <form>
          <input type="text" placeholder="Imię i nazwisko" required>
          <input type="email" placeholder="Adres e-mail" required>
          <textarea placeholder="Twoja wiadomość" required />
          <button type="submit">
            Wyślij wiadomość
          </button>
        </form>

        <div class="info">
          <h3>Dane kontaktowe</h3>
          <p><strong>Email:</strong> kontakt@adservices.pl</p>
          <p><strong>Telefon:</strong> +48 555 444 333</p>
          <p><strong>Adres:</strong> Warszawa, ul. Reklamowa 12</p>
        </div>
      </div>
    </section>
  </section>
</template>
