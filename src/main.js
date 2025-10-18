import './assets/main.css'

import { createApp } from 'vue';
import App from './App.vue';
import i18n from './i18n.js';
import router from './routes.js';
import primevue from 'primevue/config';
import ToastService from 'primevue/toastservice';
import $ from 'jquery';
import _ from 'lodash';
import noUiSlider from 'nouislider';
import "datatables.net";
import "dropzone/dist/dropzone.css";
import * as vanillaCalendarPro from 'vanilla-calendar-pro';




window.$ = $;
window.jQuery = $;
window.DataTable = $.fn.dataTable;
window._ = _;
window.noUiSlider = noUiSlider;
window.VanillaCalendarPro = vanillaCalendarPro;



//mount to #app


//createApp(App) can store in App
///frow createApp(App).mount('#app') to const app = createApp(App).mount('#app')

///for mount('#app') can cute like

const app = createApp(App)
// after createApp app.router to run it for you
app.use(router)
app.use(i18n)
app.use(primevue)
app.use(ToastService)
//after use router, then mount it
app.mount('#app')

import ("preline/dist/index.js"); 