import Layout from './Layout.vue'
import ProjectCards from './components/ProjectCards.vue'
import PhotoGallery from './components/PhotoGallery.vue'
import MotionPlayer from './components/MotionPlayer.vue'
import ContactLinks from './components/ContactLinks.vue'
import './style.css'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('ProjectCards', ProjectCards)
    app.component('PhotoGallery', PhotoGallery)
    app.component('MotionPlayer', MotionPlayer)
    app.component('ContactLinks', ContactLinks)
  }
}
