# lesson-router

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint

# Using Vue-Router 
to change any page in application. 
Have to : npm install vue-router@4

# After installation, you need to configure Vue Router in your main.js or entry point file:

import { createApp } from 'vue'
import App from './App.vue'
import { createRouter, createWebHistory } from 'vue-router'

// Import your components
import Home from './views/Home.vue'
import About from './views/About.vue'

const routes = [
  {path: '/', component: Home},
  { path: '/about', component: About }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')

# To keep footer and header the forever
keep them in App.vue. After write <router-view/> 
to show when chang to any page.
# Call Api
to call api, need to install Axios in Project 
(https://www.npmjs.com/package/axios)
code : npm install axios



# npm i vee-validate --save
the form validation library for Vue.

# npm install yup
the schema validation library that vee-validate can integrate with.

#npm install vee-validate yup
Could run this cmd to install both of them.