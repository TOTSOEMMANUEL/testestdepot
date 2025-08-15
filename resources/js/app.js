import './bootstrap';


import './plugins/axios';

import vuetify from './vuetify'
import 'vuetify/dist/vuetify.min.css';

import '@mdi/font/css/materialdesignicons.css'; /* executer d'abord la commande :npm install @mdi/font -D et apres inserer le lien precedent dans le code*/
import 'material-design-icons-iconfont/dist/material-design-icons.css'; /* executer d'abord la commande: npm install material-design-icons-iconfont -D et apres inserer le lien precedent dans le code
*/
import 'vuetify/styles';


import { createApp } from 'vue';
/* import vue3-toastify */
import Vue3Toast from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';
/* import vue3-toastify */
import App from './App.vue';
import router from './router/index.js';
import store from './store';
//createApp(App).mount('#app');
const app = createApp(App)
app.use(router) 
app.use(vuetify); 
app.use(store); 
app.use(Vue3Toast, {autoClose: 3000});
app.mount('#app')