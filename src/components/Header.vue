<script lang="ts" setup></script>

<template>
  <header>
    <nav>
      <ul>
        <li>
          <router-link to="/">
            Home
          </router-link>
        </li>
        <li>
          <router-link to="/services">
            Services
          </router-link>
        </li>
        <li>
          <router-link to="/about">
            About
          </router-link>
        </li>
        <li>
          <router-link to="/contact">
            Contact
          </router-link>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
header {
  background: #1f2937;
  padding: 1rem;
}
nav ul {
  display: flex;
  list-style: none;
  gap: 2rem;
}
nav a {
  color: white;
  text-decoration: none;
}
nav a.router-link-exact-active {
  font-weight: bold;
  text-decoration: underline;
}
</style>
