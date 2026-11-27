<script setup>
import { withBase } from 'vitepress'
</script>

<template>
  <footer class="site-footer">
    <div class="footer-top">
      <div><p class="eyebrow">Have something in mind?</p><a class="footer-invitation" :href="withBase('/contact.html')">Let’s make it <em>happen.</em></a></div>
      <a class="round-link" :href="withBase('/contact.html')">Say hello</a>
    </div>
    <div class="footer-bottom">
      <p>© 2026 Rishabh Rawat</p>
      <nav aria-label="Footer navigation">
        <a :href="withBase('/')">Home</a><a :href="withBase('/work.html')">Work</a><a :href="withBase('/photography.html')">Photography</a><a :href="withBase('/motion.html')">Motion</a><a :href="withBase('/about.html')">About</a><a :href="withBase('/process.html')">Process</a><a :href="withBase('/contact.html')">Contact</a>
      </nav>
      <a href="https://www.linkedin.com/in/rishabhrawat7070/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </div>
  </footer>
</template>
