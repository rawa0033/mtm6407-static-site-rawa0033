<script setup>
import { withBase } from 'vitepress'
</script>

<template>
  <figure class="motion-player">
    <video controls playsinline preload="metadata" :poster="withBase('/images/razer-motion.webp')" aria-label="Razer logo animation, an eight-second student motion graphics piece" aria-describedby="motion-description">
      <source :src="withBase('/media/razer-logo-animation.mp4')" type="video/mp4">
      Your browser does not support embedded video. <a :href="withBase('/media/razer-logo-animation.mp4')">Open the animation</a>.
    </video>
    <figcaption><span>Razer logo animation</span><span>00:08 · Student work</span></figcaption>
  </figure>
</template>
