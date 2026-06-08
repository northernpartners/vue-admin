import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { router } from './router'
import App from './App.vue'
import './style.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

// Initialize FlyonUI components after Vue mounts
import('flyonui/flyonui').then((module) => {
  window.HSStaticMethods?.autoInit()
  
  // Re-initialize on route changes
  router.afterEach(() => {
    setTimeout(() => {
      window.HSStaticMethods?.autoInit()
    }, 100)
  })
})
