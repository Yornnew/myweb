import { createRouter, createWebHistory } from 'vue-router';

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
import UploadFile from './pages/UploadFile.vue';
import Upload from './pages/Upload.vue';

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
    {path: '/uploadfile', component: UploadFile},
    {path: '/upload', component: Upload},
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

router.afterEach(async (to, from, failure) => {
    if (!failure) setTimeout(() => window.HSStaticMethods.autoInit(), 100);
});


//after create router, export to main.js
export default router;