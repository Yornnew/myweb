import './assets/main.css'

import { createApp } from 'vue';
import App from './App.vue';
import { createRouter, createWebHistory } from 'vue-router';
import i18n from './i18n.js';

//import all pages to run
import Home from './pages/Home.vue';
import About from './pages/About.vue';
import NotFound from './pages/NotFound.vue';
import Setting from './pages/Setting.vue';
import Discount from './components/Discount.vue';
import PricingList from './components/PricingList.vue';
import Project from './pages/Project.vue';
import ProjectPage from './pages/ProjectPage.vue';
import Register from './pages/Register.vue';
import User from './pages/User.vue';

//after import , create route to run

const routes = [
    {path: '/', component: Home},
    {path: '/about', component: About},

    //Creating nested route in Setting page
    {path: '/setting', component: Setting, children: [
        {path: '', component: Discount},
        {path: 'pricing', component: PricingList}
    ]},
    {path: '/project', component: Project},

     // will match everything and put it under `route.params.pathMatch`
    {path: '/project/:name', component: ProjectPage},
    {path: '/register', component: Register},
    {path: '/user', component: User},
    { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
]

//After, create router( keep history)

const router = createRouter ({
    //Can add style of text in this by using 
    //linkAchtiveClass and linkExactActiveClass.
    linkActiveClass: 'font-bold',
    linkExactActiveClass: 'font-bold',
    history: createWebHistory(),
    routes
})


//createApp(App) can store in App
///frow createApp(App).mount('#app') to const app = createApp(App).mount('#app')

///for mount('#app') can cute like

const app = createApp(App)
// after createApp app.router to run it for you
app.use(router)
app.use(i18n)
//after use router, then mount it
app.mount('#app')