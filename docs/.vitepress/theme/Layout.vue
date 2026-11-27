<script setup>
import { useData, withBase } from 'vitepress'
import SiteNav from './components/SiteNav.vue'
import SiteFooter from './components/SiteFooter.vue'
import HomeLayout from './HomeLayout.vue'
import PageLayout from './PageLayout.vue'
const { frontmatter, page } = useData()
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <SiteNav />
  <main v-if="page.isNotFound" id="main" class="not-found" tabindex="-1">
    <p class="eyebrow">Page not found</p>
    <h1>A small detour.</h1>
    <p>This page may have moved. You can find my projects from the homepage.</p>
    <a class="button" :href="withBase('/')">Back to home</a>
  </main>
  <HomeLayout v-else-if="frontmatter.layout === 'home'" />
  <PageLayout v-else />
  <SiteFooter />
</template>
