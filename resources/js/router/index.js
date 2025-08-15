import {createRouter, createWebHistory} from 'vue-router'
import Home from '../views/Home.vue';
import About from '../views/About.vue';
import FicheDeBout from '../views/FicheDeBout.vue';
import Caisse from '../views/Caisse.vue';
import Dashbord from '../views/Dashbord.vue';
import Roles from '../views/Roles.vue';
import Utilisateurs from '../views/Utilisateurs.vue';
import forgotPassword from '../views/forgotPassword.vue';
import resetPasswordForm from '../views/resetPasswordForm.vue';
import resetPasswordFormSent from '../views/resetPasswordFormSent.vue';
import Login from '../views/Login.vue';

import assignRole from '../views/assignRole.vue';

import usecom from '../vuex/usecom.vue';


const routes = [
    {path: '/', name:'Home', component:Home, meta: { requiresAuth: true },},

    {path: '/About', name:'About', component:About},

    {path: '/usecom', name:'usecom', component:usecom, meta: { requiresAuth: true },},

    {path: '/FicheDeBout', name:'FicheDeBout', component:FicheDeBout , meta: { requiresAuth: true }},
    {path: '/Caisse', name:'Caisse', component:Caisse , meta: { requiresAuth: true }},
    {path: '/Dashbord', name:'Dashbord', component:Dashbord , meta: { requiresAuth: true }},
    {path: '/Roles', name:'Roles', component:Roles , meta: { requiresAuth: true }},

    {path: '/assignRole', name:'assignRole', component:assignRole , meta: { requiresAuth: true }},

    {path: '/Utilisateurs', name:'Utilisateurs', component:Utilisateurs , meta: { requiresAuth: true }},
    {path: '/forgotPassword', name: 'forgotPassword', component: forgotPassword, meta: { guest: true }},
    {path: '/resetPasswordForm', name: 'resetPasswordForm', component: resetPasswordForm, meta: { guest: true }},
    {path: '/resetPasswordFormSent', name: 'resetPasswordFormSent', component: resetPasswordFormSent, meta: { requiresAuth: true }},
    {path: '/Login', name:'Login', component:Login , meta: { guest: true }},
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

// Middleware de vérification d'authentification
// Middleware de vérification d'authentification
// Middleware de vérification d'authentification
router.beforeEach((to, from, next) => {
    const isAuthenticated = localStorage.getItem('token') !== null;

    // Vérifier si la route nécessite une authentification
    if (to.matched.some(record => record.meta.requiresAuth)) {
        if (!isAuthenticated) {
            next('/Login'); // Redirige vers la page de connexion
        } else {
            next(); // Permet à la navigation de se poursuivre
        }
    } else if (to.matched.some(record => record.meta.guest)) {
        if (isAuthenticated) {
            next('/Dashbord'); // Redirige vers la page du tableau de bord
        } else {
            next(); // Permet à la navigation de se poursuivre
        }
    } else {
        next(); // Permet à la navigation de se poursuivre
    }
});


/* lorsque user n'est oas encore authentifier il ne peut accéder a aucun page sauf 'login et register 
et quand il est deja authentifier il ne peut accéder a login et register que s'il se déconnecte*/
/* router.beforeEach((to, from, next) => {
    if ((to.name === 'forgotPassword' ||  to.name === 'resetPasswordForm') && !isUserLoggedIn()) {
        next()
    }
    else if(to.name !== 'login' && !isUserLoggedIn()){
        next({name : 'login'})
    }
    else if((to.name === 'login') && isUserLoggedIn()){
        next({name : 'Dashbord'})
    }
    else{
        next()
    }
}); */
/* lorsque user n'est oas encore authentifier il ne peut accéder a aucun page sauf 'login et register 
et quand il est deja authentifier il ne peut accéder a login et register que s'il se déconnecte*/



export default router;