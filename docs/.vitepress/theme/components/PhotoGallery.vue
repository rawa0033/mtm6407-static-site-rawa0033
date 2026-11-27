<script setup>
import { computed, ref, nextTick } from 'vue'
import { withBase } from 'vitepress'

const categories = ['All', 'Portraits', 'Sport', 'Experiments']
const category = ref('All')
const photos = [
  { file: 'portrait', title: 'A quiet moment', category: 'Portraits', alt: 'A woman in a burgundy sweater rests her head on her hand', note: 'A close portrait with a simple background and a warm colour palette.' },
  { file: 'photo-005', title: 'Above the net', category: 'Sport', alt: 'A volleyball player in green and black reaches toward the ball above the net', note: 'A moment of action, framed around the player, the net, and the ball.' },
  { file: 'city', title: 'Winter sunlight', category: 'Portraits', alt: 'A smiling woman looks over her shoulder in a sunlit winter setting', note: 'An outdoor portrait with soft background detail and natural light.' },
  { file: 'light-painting', title: 'Drawing with light', category: 'Experiments', alt: 'Bright looping light trails surround a small object on a desk', note: 'An experiment in using light trails as part of a still photograph.' },
  { file: 'photo-019', title: 'Ready for the return', category: 'Sport', alt: 'Two volleyball players in green and black prepare to receive the ball', note: 'The anticipation before a play, with attention on posture and expression.' },
  { file: 'portrait-2', title: 'Nine expressions', category: 'Portraits', alt: 'A grid of nine portraits showing a woman in a burgundy sweater with different poses and expressions', note: 'A portrait contact sheet exploring how gesture changes the mood of a frame.' },
  { file: 'photo-020', title: 'At full reach', category: 'Sport', alt: 'A volleyball player extends her arm above her head to reach the ball', note: 'A vertical composition that follows the upward movement of the player.' }
]
const visible = computed(() => category.value === 'All' ? photos : photos.filter(p => p.category === category.value))
const selectedIndex = ref(0)
const selected = computed(() => visible.value[selectedIndex.value])
const dialog = ref(null)
let trigger = null
function show(index, event) {
  trigger = event.currentTarget
  selectedIndex.value = index
  nextTick(() => dialog.value?.showModal())
}
function close() { dialog.value?.close() }
function restoreFocus() { trigger?.focus() }
function move(step) { selectedIndex.value = (selectedIndex.value + step + visible.value.length) % visible.value.length }
function onKey(event) {
  if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
  if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
}
</script>

<template>
  <div class="gallery-controls" role="group" aria-label="Filter photographs">
    <button v-for="item in categories" :key="item" :aria-pressed="category === item" @click="category = item">{{ item }}</button>
  </div>
  <p class="gallery-status" aria-live="polite">{{ visible.length }} photographs · Select a photograph to see it in full.</p>
  <div class="photo-grid">
    <figure v-for="(photo, index) in visible" :key="photo.file">
      <button class="photo-button" :aria-label="`View ${photo.title}`" @click="show(index, $event)">
        <img :src="withBase(`/images/${photo.file}.webp`)" :alt="photo.alt" width="800" height="1000" loading="lazy"><span class="photo-open" aria-hidden="true">View photograph</span>
      </button>
      <figcaption><h2>{{ photo.title }}</h2><span>{{ photo.category }}</span><p>{{ photo.note }}</p></figcaption>
    </figure>
  </div>
  <dialog ref="dialog" class="lightbox" aria-label="Photograph viewer" @close="restoreFocus" @keydown="onKey" @click="event => { if (event.target === dialog) close() }">
    <div v-if="selected" class="lightbox-inner">
      <div class="lightbox-top"><p>{{ selected.title }}</p><button autofocus @click="close">Close</button></div>
      <img :src="withBase(`/images/${selected.file}.webp`)" :alt="selected.alt">
      <div class="lightbox-bottom"><button aria-label="Previous photograph" @click="move(-1)">Previous</button><span aria-live="polite">{{ selectedIndex + 1 }} of {{ visible.length }}</span><button aria-label="Next photograph" @click="move(1)">Next</button></div>
    </div>
  </dialog>
</template>
