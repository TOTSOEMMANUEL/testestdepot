<template>
    

<div>
  


  <!-- <div v-if="isLoggedIn"> -->
    
    <div>

      <!-- Preloader -->
      <div v-if="token && !isOnLoginPage && !isOnResetPassPage" class="preloader flex-column justify-content-center align-items-center">
        <img class="animation__shake" :src="LogoImage" alt="AdminLogoMTAGOPIC" height="300" width="300">
      </div>

      <TopBar v-if="token && !isOnLoginPage && !isOnResetPassPage"/>
      <Sidebar v-if="token && !isOnLoginPage && !isOnResetPassPage"/>
      <Footer v-if="token && !isOnLoginPage && !isOnResetPassPage"/>

        <!-- Control Sidebar -->
        <aside class="control-sidebar control-sidebar-dark fixed-right" style="height: 100%;" v-if="token && !isOnLoginPage && !isOnResetPassPage">
          <!-- Control sidebar content goes here -->
          <div class="p-3">
            <h5>Informations Utilisateur</h5>
            <p>nom: {{user.name }}</p>
             <p>email: {{user.email }}</p>
            <div class="dropdown-divider"></div>
            <button class="bg-white" @click="logout()" data-toggle="modal" data-target="#logoutModal">
                <i class="fas fa-sign-out-alt fa-sm fa-fw mr-2 text-gray-400"></i>Déconnexion
            </button>
            
          </div>
        </aside>
        <!-- /.control-sidebar -->
  </div>
  <RouterView/>
</div>
</template>

<script>
import { ref } from 'vue'
import { RouterView } from 'vue-router';
import Footer from './components/Footer.vue';
import Sidebar from './components/Sidebar.vue';
import TopBar from './components/TopBar.vue';

const token= localStorage.getItem('token');

/* const props = defineProps([
            "user"]
    ) */

//const user = '';

    export default {
        name: "App",
        components: {Footer, Sidebar, TopBar},
        data() {
            return {
                LogoImage:'/assets/images/LogoMTAGOPIC-removebg.png',
                isLoggedIn: false,
                token: null,
                user: {} // Utiliser un objet pour stocker les informations de l'utilisateur
            }
        },

        methods: {
              async logout() {
                await axios.get('/logout').then((res)=>{
                    localStorage.removeItem('token')
                    window.location.href='/login'
                }).catch((err)=>{
                    console.log(err) 
                })

                localStorage.removeItem('token')
                    window.location.href='/login'
            },

             async getInfoUser() {
                 await axios.get('/user') // Appel à l'API pour récupérer les informations de l'utilisateur
                      .then((res) => {
                          this.user = res.data.user; // Stocker les informations utilisateur
                          console.log('Informations utilisateur récupérées:', this.user); // Pour le débogage
                      })
                      .catch((err) => {
                          console.error('Erreur lors de la récupération des informations utilisateur:', err); // Afficher l'erreur
                      });
              }
          },
        created() {
            this.token = localStorage.getItem("token");
            if (this.token) {
                this.getInfoUser(); // Appeler la méthode pour récupérer les infos utilisateur
            }
        },
  computed: {
    isOnLoginPage() {
      return this.$route.name === 'Login';
    },
    isOnResetPassPage() {
      return this.$route.name === 'resetPasswordFormSent';
    }
  }
    }
</script>

<style scoped>

</style>