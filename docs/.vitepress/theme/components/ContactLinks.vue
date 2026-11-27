<script setup>
import { ref } from 'vue'
const status = ref('')
const email = 'rawa0033@algonquinlive.com'
async function copy() {
  try { await navigator.clipboard.writeText(email); status.value = 'Email address copied.' }
  catch { status.value = 'Please select and copy the email address above.' }
}
</script>

<template>
  <div class="contact-panel">
    <p class="eyebrow">Email me</p>
    <a class="email-link" :href="`mailto:${email}`">{{ email }}</a>
    <div class="contact-actions"><a class="button" :href="`mailto:${email}?subject=Let%E2%80%99s%20talk%20design`">Write an email</a><button class="button button-outline" @click="copy">Copy email</button></div>
    <p class="copy-status" role="status">{{ status }}</p>
    <p>Prefer to connect elsewhere?</p>
    <div class="social-links"><a href="https://www.linkedin.com/in/rishabhrawat7070/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://github.com/rawa0033" target="_blank" rel="noopener noreferrer">GitHub</a></div>
  </div>
</template>
