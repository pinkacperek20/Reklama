<script lang="ts" setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import '../../assets/css/offers.css'

interface RouteParams {
  categorySlug: string
}

const route = useRoute()
const router = useRouter()
const params = route.params as RouteParams
const categorySlug = params.categorySlug

interface Service {
  name: string
  color: string
  price: string
  example: string
  description: string
  image: string
}

interface Category {
  title: string
  services: Service[]
}

const categories: Category[] = [
  /* --------------------------------------
     Druki
  -------------------------------------- */
  {
    title: 'Print & Production',
    services: [
      {
        name: 'Business Cards',
        color: 'orange',
        price: '50 zł / 100 pcs',
        example: 'Standard business cards',
        description: 'High-quality cardstock, double-sided printing.',
        image: '/examples/Exbusinesscard.webp',
      },
      {
        name: 'Print Services',
        color: 'blue',
        price: 'Varies',
        example: 'Flyers, brochures, posters',
        description: 'Custom printed marketing materials.',
        image: '/examples/brochure.jpg',
      },
      {
        name: 'Large Format Printing',
        color: 'green',
        price: 'From 200 zł',
        example: 'Banners, posters, signage',
        description: 'Durable high-resolution prints for indoor/outdoor ads.',
        image: '/examples/banner.jpg',
      },
      {
        name: 'Stickers & Labels',
        color: 'teal',
        price: 'From 30 zł / sheet',
        example: 'Product labels, brand stickers',
        description: 'Weather-resistant stickers for packaging & branding.',
        image: '/examples/label1.jpg',
      },
      {
        name: 'Flyers & Leaflets',
        color: 'pink',
        price: 'From 120 zł / 500 pcs',
        example: 'A5, A6, DL formats',
        description: 'Perfect for events, promotions and advertising.',
        image: '/examples/flyer.jpg',
      },
      {
        name: 'Posters',
        color: 'indigo',
        price: 'From 25 zł',
        example: 'A3, A2, A1',
        description: 'High-quality posters for ads or decoration.',
        image: '/examples/poster.webp',
      },
      {
        name: 'Roll-ups',
        color: 'darkblue',
        price: 'From 250 zł',
        example: '85×200 cm displays',
        description: 'Portable advertising stands.',
        image: '/examples/rollup.webp',
      },
    ],
  },

  /* --------------------------------------
     Designy
  -------------------------------------- */
  {
    title: 'Design & Branding',
    services: [
      {
        name: 'Branding & Design',
        color: 'pink',
        price: '1000-3000 zł',
        example: 'Brandbook, fonts, colors',
        description: 'Complete brand identity system.',
        image: '/examples/brandbook.webp',
      },
      {
        name: 'Graphic Design',
        color: 'purple',
        price: '200-800 zł',
        example: 'Social media graphics, posters',
        description: 'Custom visual assets for online and print.',
        image: '/examples/design.jpg',
      },
      {
        name: 'Logo Design',
        color: 'red',
        price: '500-1500 zł',
        example: 'Professional logos',
        description: 'Unique logo tailored to your brand.',
        image: '/examples/logo.jpg',
      },
      {
        name: 'Packaging Design',
        color: 'orange',
        price: 'From 300 zł',
        example: 'Boxes, labels',
        description: 'Attractive and functional product packaging.',
        image: '/examples/package.jpg',
      },
      {
        name: 'Social Media Graphics',
        color: 'blue',
        price: '150-500 zł',
        example: 'Instagram posts, ads',
        description: 'Ready-to-use visual content for campaigns.',
        image: '/examples/social.png',
      },
    ],
  },

  /* --------------------------------------
     Serwisy online
  -------------------------------------- */
  {
    title: 'Digital Services',
    services: [
      {
        name: 'Online Advertising',
        color: 'teal',
        price: 'Varies by campaign',
        example: 'Facebook ads, Google ads',
        description: 'Digital ad designs and campaign visuals.',
        image: '/examples/ad.jpg',
      },
      {
        name: 'Websites',
        color: 'darkblue',
        price: '1500–6000 zł',
        example: 'Business websites',
        description: 'Modern, responsive websites tailored to clients.',
        image: '/examples/website.jpg',
      },
      {
        name: 'Social Media Management',
        color: 'indigo',
        price: '300–1500 zł / month',
        example: 'Content, posts, strategies',
        description: 'Full content creation + planning + posting.',
        image: '/examples/mediasocial.png',
      },
    ],
  },
]

const category = computed(() =>
  categories.find(
    c => c.title.toLowerCase().replace(/&/g, '').replace(/\s+/g, '-') === categorySlug,
  ),
)

const expandedService = ref<string | null>(null)

function toggleService(name: string) {
  expandedService.value = expandedService.value === name ? null : name
}

function goBack() {
  router.push('/')
}
</script>

<template>
  <div class="mx-auto mt-12 max-w-5xl flex flex-col gap-10">
    <button class="back-btn" @click="goBack">
      ← Back
    </button>

    <div v-if="category" class="category-box">
      <h1 class="mb-5 text-center text-3xl text-white font-bold">
        {{ category.title }}
      </h1>

      <div class="category-buttons">
        <div v-for="service in category.services" :key="service.name" class="service-container">
          <button
            class="service-btn"
            :class="service.color"
            @click="toggleService(service.name)"
          >
            {{ service.name }}
          </button>

          <transition name="slide-fade">
            <div v-if="expandedService === service.name" class="service-details">
              <img v-if="service.image" :src="service.image" alt="Example" class="service-image">

              <div class="text-content">
                <p><strong>Price:</strong> {{ service.price }}</p>
                <p><strong>Example:</strong> {{ service.example }}</p>
                <p><strong>Description:</strong> {{ service.description }}</p>
              </div>
            </div>
          </transition>
        </div>
      </div>
    </div>

    <div v-else>
      <p class="text-center text-xl text-white">
        Category not found.
      </p>
    </div>
  </div>
</template>
