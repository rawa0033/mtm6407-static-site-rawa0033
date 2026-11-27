<script setup>
import { withBase } from 'vitepress'
</script>

<template>
  <div class="project-grid">
    <a class="project-card" :href="withBase('/work.html#razer-brand-exploration')">
      <div class="project-image project-dark"><img :src="withBase('/images/razer-motion.webp')" alt="Green Razer logo from my student motion graphics project" width="1280" height="720" loading="lazy"><span class="project-type">Branding & motion</span></div>
      <div class="project-title"><h3>Razer, reimagined</h3><span>Student concept</span></div>
      <p>Exploring a gaming identity, from its visual language to a moving mark.</p>
    </a>
    <a class="project-card" :href="withBase('/photography.html')">
      <div class="project-image"><img :src="withBase('/images/city.webp')" alt="Outdoor portrait of a smiling woman in winter sunlight" width="1400" height="933" loading="lazy"><span class="project-type">Photography</span></div>
      <div class="project-title"><h3>People, in the moment</h3><span>Photo collection</span></div>
      <p>Portraits, the energy of sport, and experiments with light.</p>
    </a>
  </div>
</template>
