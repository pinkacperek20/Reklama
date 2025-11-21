<script lang="ts" setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const categories = [
  {
    title: 'Print & Production',
    services: [
      { name: 'Business Cards', color: 'orange' },
      { name: 'Print Services', color: 'blue' },
      { name: 'Large Format Printing', color: 'green' },
      { name: 'Stickers & Labels', color: 'teal' },
      { name: 'Flyers & Leaflets', color: 'pink' },
      { name: 'Posters', color: 'indigo' },
      { name: 'Roll-ups', color: 'darkblue' },
    ],
  },
  {
    title: 'Design & Branding',
    services: [
      { name: 'Branding & Design', color: 'pink' },
      { name: 'Graphic Design', color: 'purple' },
      { name: 'Logo Design', color: 'red' },
      { name: 'Packaging Design', color: 'orange' },
      { name: 'Social Media Graphics', color: 'blue' },
    ],
  },
  {
    title: 'Digital Services',
    services: [
      { name: 'Online Advertising', color: 'teal' },
      { name: 'Websites', color: 'darkblue' },
      { name: 'Social Media Management', color: 'indigo' },
    ],
  },
]

function goToOffer(categoryTitle: string) {
  const slug = categoryTitle
    .toLowerCase()
    .replace(/&/g, '')
    .replace(/\s+/g, '-')
    .trim()
  router.push(`/offers/${slug}`)
}
</script>

<template>
  <div class="mx-auto mt-12 max-w-5xl flex flex-col gap-10">
    <div
      v-for="category in categories"
      :key="category.title"
      class="category-box"
    >
      <h2 class="mb-5 text-center text-2xl text-white font-bold">
        {{ category.title }}
      </h2>

      <div class="category-buttons">
        <button
          v-for="service in category.services"
          :key="service.name"
          class="service-btn"
          :class="service.color"
        >
          {{ service.name }}
        </button>
      </div>

      <div class="mt-6 text-center">
        <button
          class="see-offer-btn"
          @click="goToOffer(category.title)"
        >
          See Offer →
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.category-box {
  padding: 1.5rem;
  border-radius: 1.5rem;
  background-image: linear-gradient(135deg, #1e3c72, #2a5298);
  box-shadow: 0 10px 15px rgba(0, 0, 0, 0.15);
  color: white;
  transition: all 0.3s ease;
}

.category-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

.service-btn {
  flex: 1 1 180px;
  min-width: 150px;
  padding: 15px 32px;
  font-size: 1.125rem;
  font-weight: 600;
  border-radius: 0.75rem;
  color: white;
  border: none;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}
.service-btn:hover {
  transform: scale(1.1);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.25);
}

/* Kolory */
.orange {
  background: linear-gradient(135deg, #ff7a18, #ffb347);
}
.blue {
  background: linear-gradient(135deg, #1e5bff, #4bc0ff);
}
.green {
  background: linear-gradient(135deg, #16a34a, #4ade80);
}
.pink {
  background: linear-gradient(135deg, #e02172, #ff72c6);
}
.purple {
  background: linear-gradient(135deg, #8e44ad, #c47bff);
}
.red {
  background: linear-gradient(135deg, #e74c3c, #ff8a80);
}
.teal {
  background: linear-gradient(135deg, #1abc9c, #7fffd4);
}
.darkblue {
  background: linear-gradient(135deg, #2c3e50, #4a6fa5);
}
.indigo {
  background: linear-gradient(135deg, #4c51bf, #7f9cff);
}

.see-offer-btn {
  padding: 12px 28px;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 9999px;
  background: linear-gradient(135deg, #ff7a18, #ffb347);
  color: white;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}
.see-offer-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
}
</style>
