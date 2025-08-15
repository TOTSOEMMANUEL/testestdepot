<template>
  <!-- Main Sidebar Container -->
  <aside class="main-sidebar sidebar-dark-primary elevation-4" style="height: 100vh; overflow-y: auto; position: fixed;">
    <!-- Brand Logo -->
    <RouterLink :to="{ name: 'Home' }" class="brand-link">
      <!-- <img :src="LogoImage" alt="AdminLTE Logo" class="brand-image img-circle elevation-3" style="opacity: .8">
      <span class="brand-text font-weight-light">MTA-GOPIC</span> -->

      <!-- <img :src="LogoImage" alt="AdminLTE Logo" class="brand-image img-circle elevation-3" style="opacity: .8" height="300" width="300"> -->
      <div class="container text-center">
          <span class="brand-text">
              <span data-letter="M">M</span>
              <span data-letter="T">T</span>
              <span data-letter="A">A</span>
              <span data-letter="-">-</span>
              <span data-letter="G">G</span>
              <span data-letter="O">O</span>
              <span data-letter="P">P</span>
              <span data-letter="I">I</span>
              <span data-letter="C">C</span>
          </span>
      </div>
    </RouterLink>

    <!-- Sidebar -->
    <div class="sidebar">
      <!-- Sidebar user panel (optional) -->
      <div class="user-panel mt-3 pb-3 mb-3 d-flex">
        <div class="image">
          <img :src="User4" class="img-circle elevation-2" alt="User Image">
        </div>
        <div class="info">
          <a href="#" class="d-block">Alexander Pierce</a>
        </div>
      </div>

      <!-- SidebarSearch Form -->
      <div class="form-inline">
        <div class="input-group" data-widget="sidebar-search">
          <input class="form-control form-control-sidebar" type="search" placeholder="Search" aria-label="Search">
          <div class="input-group-append">
            <button class="btn btn-sidebar">
              <i class="fas fa-search fa-fw"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- Sidebar Menu -->
      <nav class="mt-2">
        <ul class="nav nav-pills nav-sidebar flex-column" data-widget="treeview" role="menu" data-accordion="false">

          <!-- DEPARTEMENT RO DEBUT -->
          <li class="nav-item">
                <RouterLink 
                  :to="{ name: 'Dashbord' }" 
                  class="nav-link" 
                  :class="{ active: activeItem === 'dashbord' }" 
                  @click.prevent="('dashbord')">
                  <i class="far fa-circle nav-icon"></i>
                  <p>Dashbord</p>
                </RouterLink>


                
              </li>
          
              <li class="nav-item">
                <RouterLink 
                  :to="{ name: 'Home' }" 
                  class="nav-link" 
                  :class="{ active: activeItem === 'home' }" 
                  @click.prevent="('home')">
                  <i class="far fa-circle nav-icon"></i>
                  <p>Home</p>
                </RouterLink>
              </li>
              <li class="nav-item">
                <RouterLink 
                  :to="{ name: 'About' }" 
                  class="nav-link" 
                  :class="{ active: activeItem === 'about' }" 
                  @click.prevent="setActiveItem('about', 'adminPages')">
                  <i class="far fa-circle nav-icon"></i>
                  <p>About</p>
                </RouterLink>                                             
              </li>
            

          <!-- DEPARTEMENT FINANCIER DEBUT -->
              <li class="nav-item">
                <RouterLink 
                  :to="{ name: 'FicheDeBout' }" 
                  class="nav-link" 
                  :class="{ active: activeItem === 'fichedebout' }" 
                  @click.prevent="setActiveItem('fichedebout', 'gestionFinances')">
                  <i class="far fa-circle nav-icon"></i>
                  <p>Fiche De Bout</p>
                </RouterLink>
              </li>
              <li class="nav-item">
                <RouterLink 
                  :to="{ name: 'Caisse' }" 
                  class="nav-link" 
                  :class="{ active: activeItem === 'caisse' }" 
                  @click.prevent="setActiveItem('caisse', 'gestionFinances')">
                  <i class="far fa-circle nav-icon"></i>
                  <p>Caisse</p>
                </RouterLink>
              </li>
            
          <!-- DEPARTEMENT FINANCIER FIN -->


          <!-- GESTION DES USER DEBUT -->
          
              <li class="nav-item">
                <RouterLink 
                  :to="{ name: 'Roles' }" 
                  class="nav-link" 
                  :class="{ active: activeItem === 'roles' }" 
                  @click.prevent="setActiveItem('roles', 'gestionUsers')">
                  <i class="far fa-circle nav-icon"></i>
                  <p>Roles</p>
                </RouterLink>
              </li>
              <li class="nav-item">
                <RouterLink 
                  :to="{ name: 'Utilisateurs' }" 
                  class="nav-link" 
                  :class="{ active: activeItem === 'user' }" 
                  @click.prevent="setActiveItem('user', 'gestionUsers')">
                  <i class="far fa-circle nav-icon"></i>
                  <p>Utilisateurs</p>
                </RouterLink>
              </li>
              <li class="nav-item">
                <RouterLink 
                  :to="{ name: 'assignRole' }" 
                  class="nav-link" 
                  :class="{ active: activeItem === 'assignrole' }" 
                  @click.prevent="setActiveItem('assignrole', 'gestionUsers')">
                  <i class="far fa-circle nav-icon"></i>
                  <p>Permissions</p>
                </RouterLink>
              </li>
            
          <!-- GESTION DES USER FIN -->



        </ul>
      </nav>
      <!-- /.sidebar-menu -->
    </div>
    <!-- /.sidebar -->
  </aside>
</template>

<script>
import { ref } from "vue";
import { RouterLink } from 'vue-router';

export default {
  name: "Sidebar",
  data() {
    return {
      LogoImage: '/assets/images/AdminLogoMTAGOPIC.jpg',
      User4: '/assets/images/user4.jpg',
      //activeItem: localStorage.getItem('activeItem') || null, // Récupérer l'élément actif depuis localStorage
      //activeParent: localStorage.getItem('activeParent') || null, // Récupérer le parent actif depuis localStorage
    };
  },
  methods: {
    setActiveItem(item, parent) {
      this.activeItem = item; // Met à jour l'élément actif
      this.activeParent = parent; // Met à jour le parent actif
      localStorage.setItem('activeItem', item); // Stocke l'élément actif dans localStorage
      localStorage.setItem('activeParent', parent); // Stocke le parent actif dans localStorage
    },
    setActiveParent(parent) {
      // Vérifie si le parent est déjà actif
      if (this.activeParent === parent) {
        this.activeParent = null; // Désactive le parent si déjà actif
      } else {
        this.activeParent = parent; // Active le nouveau parent
      }
      localStorage.setItem('activeParent', this.activeParent); // Met à jour le localStorage
    }
  },
  mounted() {
    // Récupérer l'état actif lors du montage du composant
    this.activeItem = localStorage.getItem('activeItem');
    this.activeParent = localStorage.getItem('activeParent');
  }
}
</script>

<style scoped>
/* Aucun style CSS personnalisé nécessaire ici, Bootstrap gère déjà la mise en page */

.brand-text{
  color: #484848;
  font-weight: 1000;
}
.brand-text span{
  position:relative;
  display:inline-block;
}
.brand-text span::after{
  content:attr(data-letter);
  display:inline-block;
  position:absolute;
  left: 0;
  color:#fff900;
  text-shadow:
   0 0 2px #fff900
   0 0 10px #fff900;
   opacity: 0;
   animation: blinking 1.1s ease-in-out infinite;
}
/* ici ca (MTA-GOPIC) apparait et disparait juste */
@keyframes blinking {
  0%{
    opacity: 0;
  }
  30%{
    opacity: 1;
  }
  50%{
    opacity: 0;
  }
}
.brand-text span:nth-child(2)::after{animation-delay: 0.1s;}
.brand-text span:nth-child(3)::after{animation-delay: 0.2s;}
.brand-text span:nth-child(4)::after{animation-delay: 0.3s;}

.brand-text span:nth-child(5)::after{animation-delay: 0.4s;}
.brand-text span:nth-child(6)::after{animation-delay: 0.5s;}
.brand-text span:nth-child(7)::after{animation-delay: 0.6s;}

.brand-text span:nth-child(8)::after{animation-delay: 0.7s;}
.brand-text span:nth-child(9)::after{animation-delay: 0.8s;}

</style>