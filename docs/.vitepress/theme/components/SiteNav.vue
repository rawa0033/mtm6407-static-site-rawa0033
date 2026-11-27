<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, withBase } from 'vitepress'

const route = useRoute()
const open = ref(false)
const toggle = ref(null)
const nav = [
  { text: 'Work', href: '/work.html' },
  { text: 'Photography', href: '/photography.html' },
  { text: 'Motion', href: '/motion.html' },
  { text: 'About', href: '/about.html' },
  { text: 'Contact', href: '/contact.html' }
]
const active = (href) => route.path.replace(/\/$/, '') === withBase(href)
function closeMenu(event) {
  if (event?.key === 'Escape' && open.value) {
    open.value = false
    toggle.value?.focus()
  }
}
function resize() { if (window.innerWidth > 800) open.value = false }
watch(() => route.path, () => { open.value = false })
onMounted(() => {
  window.addEventListener('keydown', closeMenu)
  window.addEventListener('resize', resize)
})
onUnmounted(() => {
  window.removeEventListener('keydown', closeMenu)
  window.removeEventListener('resize', resize)
})
</script>

<template>
  <header class="site-header">
    <div class="nav-shell">
      <a :href="withBase('/')" class="wordmark" aria-label="Rishabh Rawat, home">
        <span class="brand-symbol" aria-hidden="true">r<span>.</span></span>
        <span>Rishabh<br>Rawat</span>
      </a>
      <button ref="toggle" class="menu-toggle" :aria-expanded="open" aria-controls="primary-nav" @click="open = !open">
        {{ open ? 'Close' : 'Menu' }}<span class="menu-lines" :class="{ 'is-open': open }" aria-hidden="true"></span>
      </button>
      <nav id="primary-nav" class="primary-nav" :class="{ 'is-open': open }" aria-label="Main navigation">
        <a v-for="item in nav" :key="item.href" :href="withBase(item.href)" :aria-current="active(item.href) ? 'page' : undefined" @click="open = false">{{ item.text }}</a>
      </nav>
      <span class="nav-location">Ottawa, Canada</span>
    </div>
  </header>
</template>
