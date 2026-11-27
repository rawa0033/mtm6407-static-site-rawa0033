<script setup>
import { Content, useData, withBase } from 'vitepress'
const { frontmatter } = useData()
</script>

<template>
  <main id="main" class="interior-page" :class="frontmatter.pageClass" tabindex="-1">
    <header class="page-heading">
      <p class="eyebrow">{{ frontmatter.eyebrow }}</p>
      <h1>{{ frontmatter.heading || frontmatter.title }}<em v-if="frontmatter.accent">{{ ' ' + frontmatter.accent }}</em></h1>
      <p class="page-intro">{{ frontmatter.intro }}</p>
    </header>
    <div class="page-body" :class="{ 'body-wide': frontmatter.wide }"><Content class="vp-doc" /></div>
    <aside v-if="frontmatter.next" class="next-page"><p class="eyebrow">Keep exploring</p><a class="text-link" :href="withBase(frontmatter.next.href)">{{ frontmatter.next.text }}</a></aside>
  </main>
</template>
