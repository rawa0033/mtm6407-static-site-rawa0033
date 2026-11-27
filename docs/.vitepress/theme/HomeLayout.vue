<script setup>
import { Content, withBase } from 'vitepress'
import ProjectCards from './components/ProjectCards.vue'
</script>

<template>
  <main id="main" class="home" tabindex="-1">
    <section class="home-hero" aria-labelledby="hero-title">
      <div class="hero-topline"><p class="eyebrow">Design · Motion · Photography</p><span class="small-label">A portfolio by Rishabh Rawat</span></div>
      <div class="hero-composition">
        <div class="hero-copy">
          <h1 id="hero-title">Made to<br><em>move</em> you.</h1>
          <div class="hero-description"><span class="asterisk" aria-hidden="true">✳︎</span><div><p>I’m Rishabh, a multimedia designer in Ottawa. I bring ideas to life through thoughtful design, moving images, and a curious eye.</p><a class="text-link" :href="withBase('/work.html')">Explore my work</a></div></div>
        </div>
        <a class="hero-photograph" :href="withBase('/photography.html')" aria-label="Explore my original photography">
          <div class="photo-frame"><img :src="withBase('/images/portrait.webp')" alt="Portrait photograph of a woman in a burgundy sweater, resting her head on her hand" width="933" height="1400" fetchpriority="high"></div>
          <span class="photo-caption"><span>Through my lens</span><span>Portrait study</span></span>
          <span class="image-stamp" aria-hidden="true">A different<br>point of view.</span>
        </a>
      </div>
      <div class="hero-bottom"><span>From a first sketch to the final frame.</span><a href="#selected-work">Selected work below</a></div>
    </section>
    <section id="selected-work" class="section selected-work" aria-labelledby="selected-title">
      <div class="section-heading"><div><p class="eyebrow">A few things I’ve made</p><h2 id="selected-title">Selected <em>work.</em></h2></div><a class="text-link" :href="withBase('/work.html')">View all work</a></div>
      <ProjectCards />
    </section>
    <section class="home-note section">
      <p class="eyebrow">A little about me</p>
      <div class="home-note-copy"><Content /><a class="text-link" :href="withBase('/about.html')">More about my story</a></div>
    </section>
    <section class="practice-band" aria-label="Creative practice"><span>Thoughtful interfaces</span><span aria-hidden="true">✳︎</span><span>Stories in motion</span><span aria-hidden="true">✳︎</span><span>A curious eye</span></section>
  </main>
</template>
