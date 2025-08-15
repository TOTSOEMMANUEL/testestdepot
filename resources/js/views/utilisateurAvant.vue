<template>
  <div class="content-wrapper">
    <div class="content-header">
        <div class="container-fluid">
          <v-card class="card mt-15">
    <v-card-text class="bg-primary" style="height:auto">
    <div class="fixed-header">
      <v-row justify="space-around">
      <v-col cols="6" md="3">
        <v-card-actions>
          <v-icon v-tooltip:top="'Add User'" @click="showUserForm" size="25" color="white" icon="mdi-plus-box"></v-icon>

          <v-icon v-tooltip:top="'Export Excel'" @click="exportToExcel" size="25" color="white" icon="mdi-microsoft-excel"></v-icon>

          <v-icon v-tooltip:top="'Imprimer ou Export_Pdf'" @click="printTable" size="25" color="white" icon="mdi-printer-wireless"></v-icon>


              <v-btn-toggle v-model="selectedColumns" multiple>
                    <v-menu transition="scale-transition">
                          <template v-slot:activator="{ props }">
                            <v-icon v-tooltip:top="'Column Visibility'" v-bind="props" size="25" color="white" icon="mdi-eye" style="top: 13px;"></v-icon>
                          </template>

                          <v-list>
                              <v-list-item @click="toggleColumnVisibility('id')">
                                    <v-list-item-title>ID</v-list-item-title>
                              </v-list-item>
                              <v-list-item @click="toggleColumnVisibility('name')">
                                    <v-list-item-title>Name</v-list-item-title>
                              </v-list-item>
                              <v-list-item @click="toggleColumnVisibility('role_id')">
                                    <v-list-item-title>Role</v-list-item-title>
                              </v-list-item>
                              <v-list-item @click="toggleColumnVisibility('phone')">
                                    <v-list-item-title>Phone</v-list-item-title>
                              </v-list-item>
                              <v-list-item @click="toggleColumnVisibility('email')">
                                    <v-list-item-title>Email</v-list-item-title>
                              </v-list-item>
                              <v-list-item @click="toggleColumnVisibility('active')">
                                    <v-list-item-title>Status</v-list-item-title>
                              </v-list-item>
                              <v-list-item @click="toggleColumnVisibility('created_at')">
                                    <v-list-item-title>Date</v-list-item-title>
                              </v-list-item>
                              <v-list-item @click="toggleColumnVisibility('actions')">
                                    <v-list-item-title>Actions</v-list-item-title>
                              </v-list-item>
                          </v-list>
                    </v-menu>
              </v-btn-toggle>



        </v-card-actions>
      </v-col>

      <!-- <v-col>
          <div class="d-flex justify-end mb-4">
              ddddddddddd
          </div>
      </v-col> -->

      <v-col cols="6" md="3">
        <v-text-field
        v-model="searchName"
        label="Rechercher par nom"
        variant="outlined"
        required 
         ></v-text-field>
      </v-col>

      <v-col cols="6" md="3">
          <v-text-field
            v-model="startDate"
            label="Date de début"
            type="date"
            variant="outlined"
          ></v-text-field>
        </v-col>
        <v-col cols="6" md="3">
          <v-text-field
            v-model="endDate"
            label="Date de fin"
            type="date"
            variant="outlined"
          ></v-text-field>
        </v-col>


      </v-row>
    </div>
    </v-card-text>
    <v-card-text>
    <div class="table-container" style="height:510px">

    <!-- Affichage du nombre d'éléments filtrés -->
    <div>
        <strong>Nombre d'éléments trouvés : {{ filteredUsers.length }}</strong>
    </div>
      <v-table ref="dataTable" height="499" fixed-header>
<thead>
  <tr>
    <th v-if="columnVisibility.id.isVisible" class="text-left bg-primary"><h4 class="text-white">ID</h4></th>
    <th v-if="columnVisibility.name.isVisible" class="text-center bg-primary"><h4 class="text-white">Name</h4></th>
    <th v-if="columnVisibility.role_id.isVisible" class="text-center bg-primary"><h4 class="text-white">Role</h4></th>
    <th v-if="columnVisibility.phone.isVisible" class="text-center bg-primary"><h4 class="text-white">Phone</h4></th>

    <th v-if="columnVisibility.email.isVisible" class="text-center bg-primary"><h4 class="text-white">Email</h4></th>
    <th v-if="columnVisibility.active.isVisible" class="text-center bg-primary"><h4 class="text-white">Status</h4></th>
    <th v-if="columnVisibility.created_at.isVisible" class="text-center bg-primary"><h4 class="text-white">created_at</h4></th>
    <th v-if="columnVisibility.actions.isVisible" class="text-right bg-primary"><h4 class="text-white">Actions</h4></th>
  </tr>
</thead>
<tbody>
  <tr v-if="filteredUsers.length === 0 && loadingComplete">
                <td :colspan="Object.keys(columnVisibility).filter(key => columnVisibility[key].isVisible).length" class="text-center">
                  <h3>Aucun utilisateurs trouvé.</h3>
                </td>
  </tr>
  <tr v-for="user in filteredUsers" :key="user.id" style="height: 20px;">
    <td v-if="columnVisibility.id.isVisible" class="text-left">{{ user.id }}</td>
    <td v-if="columnVisibility.name.isVisible" class="text-center">{{ user.name }}</td>
    <td v-if="columnVisibility.role_id.isVisible" class="text-center">
        <span :style="{
          display: 'inline-block',
          padding: '5px',
          borderRadius: '4px',
          backgroundColor: 'blue',
          color: 'white'
        }">
          {{ getRoleName(user.role_id) }}
        </span>
    </td>
    <td v-if="columnVisibility.phone.isVisible" class="text-center">{{ user.phone }}</td>
    <td v-if="columnVisibility.email.isVisible" class="text-center">{{ user.email }}</td>
    <!-- <td v-if="columnVisibility.active.isVisible" class="text-center">{{ user.active ? 'Active' : 'Inactive' }}</td> -->
    <td v-if="columnVisibility.active.isVisible" class="text-center">
      <span :style="{
              display: 'inline-block',
              padding: '5px',
              borderRadius: '4px',
              backgroundColor: user.active ? 'green' : 'red',
              color: 'white'
          }">
          {{ user.active ? 'Active' : 'Inactive' }}
      </span>
  </td>
    <td v-if="columnVisibility.created_at.isVisible" class="text-center">{{ new Date(user.created_at).toLocaleDateString() }}</td>
    <td v-if="columnVisibility.actions.isVisible" class="text-right">
        <v-icon size="25" color="primary" icon="mdi-pencil" @click="editUser(user)"></v-icon> 
        <v-icon size="25" color="error" icon="mdi-delete-alert" @click="confirmDelete(user.id, user.name)" ></v-icon>
    </td>
</tr>
</tbody>
      </v-table>

    </div>
    <v-progress-circular v-if="loading" indeterminate color="primary"></v-progress-circular>
    </v-card-text>
    
  </v-card>

  <v-dialog v-model="showDialog" max-width="700px" persistent ref="userDialog">
      <v-card>
          <v-card-title>{{ dialogTitle }}</v-card-title>
          
          <v-card-text>
              <!-- <v-form @submit.prevent>  -->
                <v-row justify="space-around">
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="name"
                      label="Name"
                      variant="outlined"
                      required 
                      :error-messages="errorMessages.name"
                      @input="debouncedValidateName"
                    ></v-text-field>
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="selectedRoleName"
                      label="Selected Tag"
                      variant="outlined"
                      readonly
                      :error-messages="errorMessages.role_id"
                      @input="debouncedValidateUserSelectedRole"
                    ></v-text-field>
                    <!-- :error-messages="errorMessages.tag_id"
                      @input="debouncedValidateUserSelectedTag" -->
                          <!-- <v-btn @click="showTagModal = true">Ouvrir Modal</v-btn> -->
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="phone"
                      label="Phone"
                      variant="outlined"
                      required
                      :error-messages="errorMessages.phone"
                      @input="debouncedValidatePhone"
                    ></v-text-field>
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="email"
                      label="Email"
                      variant="outlined"
                      required
                      type="email"
                      :error-messages="errorMessages.email"
                      @input="debouncedValidateEmail"
                    ></v-text-field>
                  </v-col>

                 <v-col cols="12" md="6">
                    <v-text-field
                      v-model="password"
                      :type="showPassword ? 'text' : 'password'"
                      label="Nouveau Mot de passe"
                      variant="outlined"
                      required
                      :error-messages="errorMessages.password"
                      @input="debouncedValidatePassword"
                      :append-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
                      @click:append="togglePasswordVisibility"
                    ></v-text-field>
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="passwordConfirm"
                      label="Confirmer le mot de passe"
                      variant="outlined"
                      required
                      :type="showPasswordConfirm ? 'text' : 'password'"
                      :error-messages="errorMessages.passwordConfirm"
                      @input="debouncedValidatePasswordConfirm"
                      :append-icon="showPasswordConfirm ? 'mdi-eye-off' : 'mdi-eye'"
                      @click:append="togglePasswordConfirmVisibility"
                    ></v-text-field>
                  </v-col>

                  <!-- <v-col cols="6">
                    <v-text-field
                      v-model="userActived"
                      label="Actived"
                      variant="outlined"
                      required
                      disabled="disabled"
                      
                    ></v-text-field>
                  </v-col> -->
                  
                    <v-col cols="6" md="3">
                      <v-btn :color="active ? 'green' : 'red'" @click="toggleActive">
                        {{ active ? 'Activer' : 'Désactiver' }}
                      </v-btn>
                    </v-col>
                    <v-col cols="6" md="3">
                      <v-btn @click="showRoleModal = true">Select Role</v-btn>
                    </v-col>
                  
                </v-row>

                <v-card-actions>
                  <v-btn color="primary" @click="saveUser" :disabled="isSaving">Save</v-btn>
                  <v-btn color="error" @click="closeDialog">Cancel</v-btn>
                </v-card-actions>

              <!-- </v-form> -->
          </v-card-text>
          
      </v-card>
  </v-dialog>

<!-- Modal pour la sélection de tags -->
<!-- <v-dialog v-model="showTagModal" max-width="400">
      <v-card>
        <v-card-title>Sélectionner un Tag</v-card-title>
        <v-card-text>
          <v-list>
            <v-list-item
              v-for="tag in tags"
              :key="tag.id"
              @click="selectTag(tag)"
            >
              <v-list-item-title>{{ tag.tagName }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-card-text>
        <v-card-actions>
          <v-btn @click="showTagModal = false">Fermer</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog> -->

    
      <v-dialog v-model="showRoleModal" transition="dialog-bottom-transition" width="auto" scrollable persistent>
        <v-card class="bg-primary" prepend-icon="mdi-alpha-r-circle" title="Selection du Role">
          <!-- <v-divider class="mt-3"></v-divider> -->
          <v-card-text class="px-4" style="height: 250px;">
            <v-radio-group v-model="selectedRoleId" @change="validateUserSelectedRole" messages="Selection du role de l'utilisateur" ref="radioGroup">
              <v-radio
              v-for="role in roles"
              :key="role.id"
              :label="role.name"
              :value="role.id" 
            ></v-radio>
            </v-radio-group>
          </v-card-text>
          <v-divider></v-divider>
          <v-card-actions>
            <v-btn @click="confirmSelection">Confirmer</v-btn>
            <v-btn @click="closeShowRoleModal">Fermer</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>

      
    
  <v-dialog v-model="confirmDialog" max-width="400" persistent ref="confirmDialog">
    <v-card>
    <v-card-title class="headline">Confirmer la suppression</v-card-title>
    <v-card-text>
      Êtes-vous sûr de vouloir supprimer cet utilisateur "{{ userToDeleteName }}" ?
    </v-card-text>
    <v-card-actions>
      <v-spacer></v-spacer>
      <v-btn color="green" text @click="deleteUserConfirmed">OK</v-btn>
      <v-btn color="red" text @click="confirmDialog = false">Annuler</v-btn>
    </v-card-actions>
    </v-card>
  </v-dialog>

        </div>
        <!-- :error-messages="errorMessages.actived"
          @input="debouncedValidateUserActived" -->
    </div>
  </div>
</template>

<script>
    import { ref } from 'vue';
    import axios from 'axios';
    import { toast } from 'vue3-toastify';
    import { debounce } from 'lodash';
    import 'jspdf-autotable';

    //import { shallowRef } from 'vue'
    
    import * as XLSX from 'xlsx';
    import jsPDF from 'jspdf';
    import html2canvas from 'html2canvas';
    
    
    const notify = (message) => {
      toast.success(message, {
      autoClose: 300,
      position: toast.POSITION.TOP_CENTER,
      });
    };
    
    const notifyError = (message) => {
      toast.error(message, {
      autoClose: 300,
      position: toast.POSITION.TOP_LEFT,
      });
    };

    export default {
        name: "Users",
      
        data() {
          return {
            roles: [],
            users: [],
            confirmDialog: false,
            selectedColumns: [], // Initialisez cette propriété
            showDialog: false,
            dialogTitle: '',

            showPassword: false, //password visible
            showPasswordConfirm: false, //password visible

            selectedRoleId: null, // Pour stocker l'ID du tag sélectionné
            selectedRoleName: '',   // Stocke le nom du tag sélectionné
            showRoleModal: false,

            searchName: '',
            startDate: '',
            endDate: '',

            userToDelete: null,
            userToDeleteName: '',

            name: '',
            phone: '',
            email: '',
            password: '',
            passwordConfirm: '',
            active: '',
            role_id :null,

            isSaving: false, // Propriété pour contrôler l'état du bouton
            loadingComplete: false, // Ajoutez cette variable
            loading: false,

            errorMessages: {
              name: [],
              phone: [],
              email: [],
              active: [],
              password: [],
              passwordConfirm: [],
              role_id: [],
          },

          columnVisibility: {
              id: {label: 'ID',isVisible: true,},
              name: {label: 'Name',isVisible: true,},
              role_id: {label: 'Role',isVisible: true,},
              phone: {label: 'phone',isVisible: true,},
              email: {label: 'email',isVisible: true,},
              active: {label: 'Status',isVisible: true,},
              created_at: {label: 'Date',isVisible: true,},
              actions: {label: 'Actions',isVisible: true,},
            },

          editingUser: null,
          isEditing: false, // Indique si nous sommes en mode édition
          //changePassword: false, // Indicateur pour changer le mot de passe
          selectedUserId: null, // ID de l'utilisateur actuellement sélectionné

          };

          
        },

      computed: {
          filteredUsers() {
          return this.users.filter(user => {
            const userDate = new Date(user.created_at); // Champ de date de création
            const start = new Date(this.startDate);
            const end = new Date(this.endDate);

            const isWithinRange = 
              (!this.startDate || userDate >= start) && 
              (!this.endDate || userDate <= end);
            
            return (
              user.name.toLowerCase().includes(this.searchName.toLowerCase()) && 
              isWithinRange
            );
          });
        },
      },

      created (){
          this.fetchUsers() // Récupérer les utilisateurs dès que le composant est monté
            .then(() => {
              //this.loadColumnVisibility: il sagit de la fonction 
              this.checkDialogState(); // Vérifie l'état du dialogue au chargement
              //this.checkConfirmDialogState(); // Vérifie l'état du dialogue de confirmation
              //this.loadConfirmDialogState(); //(afficher nom a la supression)
              });

                  this.fetchRoles();
              this.debouncedValidateName = debounce(this.validateName, 300);
              this.debouncedValidatePhone = debounce(this.validatePhone, 300);
              this.debouncedValidateEmail = debounce(this.validateEmail, 300);
              this.debouncedValidatePassword = debounce(this.validatePassword, 300);
              this.debouncedValidatePasswordConfirm = debounce(this.validatePasswordConfirm, 300);
              this.debouncedValidateUserSelectedRole = debounce(this.validateUserSelectedRole, 300);
      },

      methods: {

        togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  },
  togglePasswordConfirmVisibility() {
    this.showPasswordConfirm = !this.showPasswordConfirm;
  },

        confirmSelection() {
            const selectedRole = this.roles.find(role => role.id === this.selectedRoleId)
            if (selectedRole) {
              this.selectedRoleName = selectedRole.name // Mettre à jour le champ texte
            }
            this.showRoleModal = false // Fermer le modal
            console.log('Role sélectionné:', this.selectedRoleId);
        },
        closeShowRoleModal(){
            this.selectedRoleId = null; // Ou la valeur par défaut souhaitée
            this.selectedRoleName= '';
            this.validateUserSelectedRole(); // Revalider après annulation
            this.showRoleModal = false // Fermer le modal
        },

        fetchUsers() {
          this.loading = true;
          this.loadingComplete = false;
          return axios.get('/users')
            .then(response => {
            this.users = response.data;
            console.log('Fetched users:', this.users);
            })
            .catch(error => {
            console.error('Error fetching users:', error);
            })
            .finally(() => {
            this.loading = false;
            this.loadingComplete = true;
            console.log('Loading complete:', this.loadingComplete);
            });
        },

        fetchRoles() {
            axios.get('/rolesfech')
            .then(response => {
              // Assurez-vous que chaque tag a une propriété 'name' que vous pouvez utiliser
              this.roles = response.data; // Chaque élément doit être un objet avec 'name' ou autre propriété
              console.log('Roles chargés :', this.roles);
            })
            .catch(error => {
              console.error('Erreur lors du chargement des roles :', error);
            });
        },

        getRoleName(roleId) {
          const role = this.roles.find(t => t.id === roleId);
          return role ? role.name : 'Unknown'; // Return 'Unknown' if tag is not found
        },

        /* focusOnSelectedRadio() {
    this.$nextTick(() => {
        const radio = this.$refs.radioGroup.$el.querySelector(`input[value="${this.selectedTagId}"]`);
        if (radio) {
            radio.focus(); // Met le focus sur le radio sélectionné
        }
    });
}, */

        checkDialogState() {
          const dialogState = localStorage.getItem('dialogOpen');
          if (dialogState) {
            this.showDialog = true;
            this.showRoleModal = true;
            this.name = localStorage.getItem('name') || '';
            this.phone = localStorage.getItem('phone') || '';
            this.email = localStorage.getItem('email') || '';
            this.password = localStorage.getItem('password') || '';
            this.passwordConfirm = localStorage.getItem('passwordConfirm') || '';

            this.selectedRoleName = localStorage.getItem('selectedRoleName') || '';
            this.selectedRoleId = localStorage.getItem('selectedRoleId'); // Charger l'ID du tag

            // Vérifiez si selectedTagId est défini et si les tags sont chargés
        if (this.selectedRoleId && this.roles.length > 0) {
            // A ce stade, selectedTagId est déjà l'ID du tag
            const selectedRole = this.roles.find(role => role.id == this.selectedRoleId);
            if (selectedRole) {
                this.selectedRoleName = selectedRole.name; // Mettre à jour le nom du tag
            }
        }

            /* this.password = ''; // Réinitialiser le mot de passe
            this.passwordConfirm = ''; // Réinitialiser la confirmation */

            this.dialogTitle = localStorage.getItem('dialogTitle') || 'Add User';
            const userId = localStorage.getItem('userId');
            console.log('Retrieved user ID:', userId);
            
            if (userId) {
            this.editingUser = this.users.find(user => user.id == userId);
            console.log('Editing User:', this.editingUser);
            }
            /* // Appliquer le focus après le rendu
        this.$nextTick(() => {
            this.focusOnSelectedRadio();
        });*/
          } 
        },

        /* checkConfirmDialogState() {
        const confirmDialogState = localStorage.getItem('confirmDialogOpen');
        const storedUserId = localStorage.getItem('userToDelete');
        
        if (confirmDialogState && storedUserId) {
          this.userToDelete = storedUserId; // Récupère l'ID du tag
          const user = this.users.find(t => t.id === this.userToDelete);
          if (user) {
            this.userToDeleteName = user.name; // Récupère le nom du tag
            this.confirmDialog = true; // Ouvre le dialogue de confirmation
          }
        } else {
          // Réinitialisez l'état si aucune action n'est requise
          this.confirmDialog = false;
          this.userToDelete = null;
          this.userToDeleteName = '';
        }
      }, */

      /* loadConfirmDialogState() {//(afficher nom a la supression)
        const dialogState = localStorage.getItem('confirmDialogOpen');
        const userId = localStorage.getItem('userToDelete');
        const name = localStorage.getItem('userToDeleteName');
        if (dialogState && userId && name) {
          const user = this.users.find(t => t.id === userId);
          if (user) {
            this.confirmDialog = true;
            this.userToDelete = userId;
            this.userToDeleteName = name;
          } else {
            this.confirmDialog = false; // Fermez le dialogue si le tag n'existe pas
          }
        }
      }, */

        toggleColumnVisibility(column) {
          this.columnVisibility[column].isVisible = !this.columnVisibility[column].isVisible;
        },

          showUserForm() {
            this.dialogTitle = 'Add User';
            this.name = '';
            this.selectedRoleName = '';
            this.phone = '';
            this.email = '';
            this.password = '';
            this.passwordConfirm= '';
            this.active = '';

            this.editingUser = null;
            this.isEditing = false;

            this.errorMessages= {
                  name: [],
                  role_id: [],
                  phone: [],
                  email: [],
                  active: [],
                  password: [],
                  passwordConfirm: [],
              };

            this.showDialog = true;
            this.showRoleModal = true;
            localStorage.setItem('dialogOpen', 'true'); // Enregistre l'état
            localStorage.removeItem('name'); // Supprime les anciennes données
            localStorage.removeItem('selectedRoleId');
            localStorage.removeItem('phone');
            localStorage.removeItem('email');
            localStorage.removeItem('active');
            localStorage.removeItem('password');
            localStorage.removeItem('passwordConfirm');
            localStorage.removeItem('dialogTitle');
            localStorage.removeItem('userId'); // Supprime l'ID du tag
          },

          editUser(user) {
            // Récupérer le nom du tag à partir de l'ID
//const selectedTag = this.tags.find(tag => tag.id === Number(user.tag_id));
//this.selectedTagName = selectedTag.tagName;

if (!this.roles.length) {
        console.warn('Roles are not loaded yet.');
        return;
    }

    const selectedRole = this.roles.find(role => role.id === user.role_id);

    if (selectedRole) {
        this.selectedRoleName = selectedRole.name;
        this.selectedRoleId = selectedRole.id; // Définir l'ID du tag sélectionné
        console.log('Informations du role:', selectedRole);
    } else {
        this.selectedRoleName = '';
        this.errorMessages.push('Role non trouvé.');
    }

            this.dialogTitle = 'Edit User';

            this.isEditing = true; // Passer en mode édition
            this.selectedUserId = user.id; // Stocker l'ID de l'utilisateur sélectionné
            

            this.name = user.name; // Définit le nom du tag à modifier
            this.phone = user.phone;
            this.email = user.email;
            this.active = user.active;
            this.changePassword = false; // Ne pas afficher le champ de mot de passe par défaut
            this.password = user.password;
            this.passwordConfirm = user.passwordConfirm;

            //this.selectedTagName = getTagName(user.tag_id);
            //this.selectedTagName = user.tag_id;
            //this.selectedTagName = this.tags.find(tag => tag.id === user.tag_id)?.tagName || '';

            this.editingUser = user; // Définit l'objet du tag en cours d'édition
            this.errorMessages = [];
            this.showDialog = true; // Ouvre le dialogue
            this.showRoleModal = true; // Ouvre le modal pour sélectionner le tag
          
            // Enregistrer l'état dans localStorage
            //localStorage.setItem('dialogOpen', 'true'); // Enregistre l'état

            localStorage.setItem('name', user.name); // Enregistre le nom du tag
            localStorage.setItem('phone', user.phone);
            localStorage.setItem('email', user.email);
            localStorage.setItem('active', user.active);
            localStorage.setItem('password', user.password);
            localStorage.setItem('passwordConfirm', user.passwordConfirm);
            // Enregistrer dans localStorage(le tag de l'utilisateur concerner)
            localStorage.setItem('selectedRoleId', this.selectedRoleId);
            localStorage.setItem('selectedRoleName', this.selectedRoleName);

            localStorage.setItem('dialogTitle', this.dialogTitle); // Enregistre le titre
            localStorage.setItem('userId', user.id); // Enregistre l'ID du tag
          },

          confirmDelete(userId, name) {
          
          const user = this.users.find(t => t.id === userId); //(afficher nom a la supression)
          if (user) { //(afficher nom a la supression)
            this.userToDelete = userId;
            this.userToDeleteName = user.name; // Stockez le nom du tag à supprimer(afficher nom a la supression)
            this.confirmDialog = true;
            
            localStorage.setItem('confirmDialogOpen', 'true');
            localStorage.setItem('userToDelete', userId);
            localStorage.setItem('userToDeleteName', user.name);
          }
        },

        deleteUserConfirmed() {
          axios.delete(`/users/${this.userToDelete}`)
          .then(() => {
            // Mettez à jour l'état local immédiatement
            this.users = this.users.filter(user => user.id !== this.userToDelete);
            notify('Delete Success');

            // À ce moment, vous pouvez décider de retirer ou non les éléments de localStorage
            localStorage.removeItem('confirmDialogOpen'); // Supprime l'état
            /*this.tagToDelete = null;*/
            localStorage.removeItem('userToDelete'); // Supprime l'ID du tag
          })
          .catch(error => {
            console.error('Error deleting user:', error);
            notifyError('Error deleting user');
          })
          .finally(() => {
            //this.confirmDialog = false;
            this.closeConfirmDialog(); // Ferme le dialogue
            // Réinitialisez les valeurs si nécessaire
            this.userToDelete = null; // Réinitialisez l'ID du tag
          });
        },

        closeConfirmDialog() {
        this.confirmDialog = false;
        this.userToDeleteName = ''; // Réinitialisez le nom(afficher nom a la supression)
        localStorage.removeItem('confirmDialogOpen'); // Supprime l'état
        localStorage.removeItem('userToDelete'); // Supprime l'ID du tag
        localStorage.removeItem('userToDeleteName');// Réinitialisez le nom(afficher nom a la supression)
      },

      toggleActive() {
          this.active = !this.active;  // Basculer l'état
      },

      validateName() {
        this.errorMessages.name = [];
        // Vérifier si le champ est vide
        if (!this.name.trim()) {
          this.errorMessages.name.push('Le champ ne peut pas être vide.');
        }
        // Supprimer les espaces en début et en fin et vérifier l'unicité
        const trimmedName = this.name.trim();
        // Vérifier l'unicité
        const isDuplicate = this.isDuplicateName(trimmedName);
        if (isDuplicate) {
          this.errorMessages.name.push('Le nom doit être unique.');
        }
      },
      isDuplicateName(trimmedName) {
        if (this.isEditing) {
          return this.users.some(user => user.name.trim().toLowerCase() === trimmedName.toLowerCase() && user.id !== this.selectedUserId);
        }
        return this.users.some(user => user.name.trim().toLowerCase() === trimmedName.toLowerCase());
      },
      validatePhone() {
          this.errorMessages.phone = [];
          // Vérifier si le champ est vide
          if (!this.phone.trim()) {
            this.errorMessages.phone.push('Le champ ne peut pas être vide.');
          }
          // Supprimer les espaces en début et en fin et vérifier l'unicité
          const trimmedPhone = this.phone.trim();
          const isDuplicate = this.isDuplicatePhone(trimmedPhone);
          if (isDuplicate) {
            this.errorMessages.phone.push('le phone doit être unique.');
          }
      },
      isDuplicatePhone(trimmedPhone) {
        if (this.isEditing) {
          return this.users.some(user => user.phone.trim().toLowerCase() === trimmedPhone.toLowerCase() && user.id !== this.selectedUserId);
        }
        return this.users.some(user => user.phone.trim().toLowerCase() === trimmedPhone.toLowerCase());
      },
      validateEmail() {
          this.errorMessages.email = [];
          // Vérifier si le champ est vide
          if (!this.email.trim()) {
            this.errorMessages.email.push('Le champ ne peut pas être vide.');
          }
          // Supprimer les espaces en début et en fin et vérifier l'unicité
          const trimmedEmail = this.email.trim();
          const isDuplicate = this.isDuplicateEmail(trimmedEmail);
          if (isDuplicate) {
            this.errorMessages.email.push('L\'email doit être unique.');
          }
      },
      isDuplicateEmail(trimmedEmail) {
        if (this.isEditing) {
          return this.users.some(user => user.email.trim().toLowerCase() === trimmedEmail.toLowerCase() && user.id !== this.selectedUserId);
        }
        return this.users.some(user => user.email.trim().toLowerCase() === trimmedEmail.toLowerCase());
      },
      /* validatePasswordConfirm() {
          this.errorMessages.passwordConfirm = [];
          // Vérifier si le champ est vide
          if (!this.passwordConfirm.trim()) {
            this.errorMessages.passwordConfirm.push('Le champ ne peut pas être vide.');
          }
          if (this.passwordConfirm !== this.password) {
            this.errorMessages.passwordConfirm.push('Les mots de passe ne correspondent pas.');
          }
      }, */
      validatePasswordConfirm() {
          this.errorMessages.passwordConfirm = [];
          
          
            if (!this.passwordConfirm) {
                this.errorMessages.passwordConfirm.push('Le champ ne peut pas être vide.');
            }
            if (this.passwordConfirm !== this.password) {
                this.errorMessages.passwordConfirm.push('Les mots de passe ne correspondent pas.');
          
          }
          
      },
      validatePassword() {
          this.errorMessages.password = [];
          
            // Vérifier si le champ est défini
            if (!this.password) {
              this.errorMessages.password.push('Le champ ne peut pas être vide.');
              return;
            }
            // Vérifier la longueur du mot de passe
            const trimmedPassword = this.password.trim();
            if (trimmedPassword.length < 8) {
              this.errorMessages.password.push('Le mot de passe doit comporter au moins 8 caractères.');
            }
          
          
      },
      validateUserSelectedRole(){
          this.errorMessages.role_id = []; // Réinitialiser les messages d'erreur
          if (this.selectedRoleId === null || this.selectedRoleId === '') {
              this.errorMessages.role_id.push('Le champ ne peut pas être vide.');
          }
      },
      saveUser() {
          // Valider les entrées utilisateur
          this.validateName();
          this.validatePhone();
          this.validateEmail();
          this.validatePassword();
          this.validatePasswordConfirm();
          this.validateUserSelectedRole();
      
          // Vérifier les erreurs de validation
          if (this.errorMessages.name.length > 0 || 
              this.errorMessages.phone.length > 0 || 
              this.errorMessages.email.length > 0 || 
              this.errorMessages.password.length > 0 || 
              this.errorMessages.passwordConfirm.length > 0 ||
              this.errorMessages.role_id.length > 0) {
              //console.warn('Validation errors present:', this.errorMessages);
              return;
          }
      
          // Vérifier si tag_id est défini
         /*  if (!this.selectedTagId) {
              console.warn('tag_id est requis mais est undefined.');
              return;
          } */
      
          // Préparer les données à envoyer
          const data = {
              name: this.name,
              phone: this.phone,
              email: this.email,
              password: this.password,
              passwordConfirm: this.passwordConfirm, 
              active: this.active === true, 
              role_id: this.selectedRoleId,  // Utilisez selectedTagId ici
          };
          // Ajoutez le mot de passe uniquement si en mode ajout ou si le switch est activé
    /* if (!this.isEditing || (this.isEditing && this.changePassword)) {
      data.password = this.password;
      data.passwordConfirm = this.passwordConfirm;
    } */
      
          console.log('Données à envoyer:', data);
      
          this.isSaving = true; // Désactiver le bouton
      
          // Vérifier si nous sommes en mode édition ou ajout
          if (this.editingUser) {
              axios.put(`/users/${this.editingUser.id}`, data)
                  .then(response => {
                      const index = this.users.findIndex(user => user.id === this.editingUser.id);
                      if (index !== -1) {
                          this.users[index] = response.data;
                      }
                      notify('Mise à jour réussie');
                  })
                  .catch(error => {
                      console.error('Erreur lors de la mise à jour de l\'utilisateur:', error);
                  })
                  .finally(() => {
                      this.isSaving = false; // Réactiver le bouton
                      this.closeDialog();
                  });
          } else {
              axios.post('/users', data)
                  .then(response => {
                    const { access_token } = response.data; // Récupérer le token

                // Stocker le token dans le localStorage
                localStorage.setItem('token', access_token);
                    this.token = access_token; // Mettre à jour le token dans le data
                      //this.users.push(response.data);
                      this.users.push(response.data.user); // Ajouter l'utilisateur à la liste (en supposant que l'utilisateur est renvoyé dans la réponse)
                      console.log('token:', this.token);
                      notify('Utilisateur créé avec succès');
                  })
                  .catch(error => {
                      console.error('Erreur lors de la mise à jour de l\'utilisateur:', error.response.data);
    if (error.response && error.response.data) {
        console.error('Détails de l\'erreur:', error.response.data);
    }
                  })
                  .finally(() => {
                      this.isSaving = false; // Réactiver le bouton
                      console.log('Mot de passe:', this.password);
                        console.log('Confirmation du mot de passe:', this.passwordConfirm);
                      this.closeDialog();
                  });
          }
      },

      closeDialog() {
          this.showDialog = false;
          localStorage.removeItem('dialogOpen'); // Supprime l'état
          localStorage.removeItem('name'); // Supprime les 
          localStorage.removeItem('selectedRoleId'); // Supprime l'ID du tag
          localStorage.removeItem('selectedRoleName'); // Supprime le nom du tag
          localStorage.removeItem('phone');
          localStorage.removeItem('email');
          localStorage.removeItem('password');
          localStorage.removeItem('passwordConfirm');
          localStorage.removeItem('active');
          localStorage.removeItem('dialogTitle');
          localStorage.removeItem('userId'); // Supprime l'ID du tag

          this.selectedRoleId = null; // Ou la valeur par défaut souhaitée
          this.selectedRoleName= '';
          //this.validateUserSelectedTag(); // Revalider après annulation
      },

      // Nouveaux Méthodes pour l'Exportation et l'Impression
      exportToExcel() {
    // Utiliser les utilisateurs filtrés
    const filteredUsers = this.filteredUsers;

    // Vérifier s'il y a des utilisateurs à exporter
    if (filteredUsers.length === 0) {
        notifyError('Aucun utilisateur à exporter sur Excel!!!');
        return;
    }

    // Définir les propriétés à afficher
    const propertiesToDisplay = ['name', 'phone', 'email', 'role']; // Ajoutez ici les propriétés souhaitées

    // Transformer les utilisateurs pour remplacer tag_id par tagName et ne garder que les propriétés souhaitées
    const usersToExport = filteredUsers.map(user => {
        const userObject = {
            name: user.name,
            phone: user.phone,
            email: user.email,
            role: this.getRoleName(user.role_id) // Remplacez l'ID par le nom du tag
        };
        return propertiesToDisplay.reduce((obj, prop) => {
            if (userObject[prop] !== undefined) {
                obj[prop === 'role_id' ? 'role' : prop] = userObject[prop]; // Remplacez tag_id par tagName
            }
            return obj;
        }, {});
    });

    // Créer une feuille de calcul avec le tableau transformé
    const ws = XLSX.utils.json_to_sheet(usersToExport);

    // Créer un nouveau classeur et ajouter la feuille
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Users');

    // Écrire le fichier Excel
    XLSX.writeFile(wb, 'users.xlsx');
},

    getBase64Image(url) {
          return new Promise((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = "Anonymous"; // Pour éviter les problèmes de CORS
            img.onload = () => {
              const canvas = document.createElement('canvas');
              canvas.width = img.width;
              canvas.height = img.height;
              const ctx = canvas.getContext('2d');
              ctx.drawImage(img, 0, 0);
              const dataURL = canvas.toDataURL('image/png');
              resolve(dataURL);
            };
            img.onerror = (error) => {
              reject(error);
            };
            img.src = url; // Remplacez par l'URL de votre logo
          });
        },

        printTable() {
      const printContent = this.$refs.dataTable.$el.cloneNode(true);
      const actionColumn = printContent.querySelectorAll('th:nth-child(n+8), td:nth-child(n+8)');

      // Masquer la colonne "Action"
      actionColumn.forEach(cell => {
        cell.style.display = 'none';
      });

      // URL de votre logo
      const logoUrl = "/LogoMTAGOPIC-removebg.png"; // Remplacez par l'URL correcte

      this.getBase64Image(logoUrl).then((logoBase64) => {
        // Créer une nouvelle fenêtre pour l'impression
        const printWindow = window.open('', '', 'height=500,width=800');

        printWindow.document.write(`
          <html>
            <head>
              <title>Liste des Utilisateurs</title>
              <style>
                head{
                  background-color: #000000;
                }
                body {
                  font-family: Arial, sans-serif;
                  margin: 20px;
                  text-align: center;
                  background-color: #ffffff; /* Fond blanc */
                }
                .header {
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  margin-bottom: 20px;
                }
                .logo {
                  width: 250px; /* Ajustez la taille selon vos besoins */
                }
                table {
                  width: 100%;
                  border-collapse: collapse;
                }
                th, td {
                  border: 1px solid #000;
                  padding: 8px;
                  text-align: center;
                }
                th {
                  background-color: #f2f2f2;
                }
                footer {
                  position: fixed; /* Fixe le footer en bas */
                    bottom: 0; /* Positionne le footer en bas de la page */
                    left: 0;
                    right: 0;
                    height: 40px; /* Hauteur fixe du footer */
                    font-size: 9px; /* Taille de la police */
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 5px 10px; /* Réduisez le remplissage */
                    background-color: #fff; /* Couleur de fond du pied de page */
                    border-top: 1px solid #000;
                }
              </style>
            </head>
            <body>
              <div class="header">
                <img src="${logoBase64}" alt="Logo" class="logo"/>
                <span>Date d'impression : ${new Date().toLocaleDateString()}</span>
              </div>
              ${printContent.innerHTML}
              <footer>
                <div style="text-align:left">
                  Siège Social : Douala Bonanjo<br>
                  Tél. (237) 6 40 65 65 29 / 6 40 65 75 88 / 2 33 43 23 23<br>
                  BP 336 Rue Kitchener Cameroun
                </div>
                <div>
                  MTA GOPIC<br>
                  Membre du GIE MTA – DC<br>
                  World Wide Provider
                </div>
                <div>
                  NIU : M011200044595B RCCM : 2012/M/05<br>
                  www.mtaafrique.com<br>
                  contact@mtacolis.com
                </div>
              </footer>
            </body>
          </html>
        `);

        printWindow.document.close();

        // Ajoutez un délai pour s'assurer que l'image est complètement chargée
        setTimeout(() => {
          printWindow.print();
          printWindow.close(); // Fermez la fenêtre après l'impression
        }, 500); // Ajustez le délai si nécessaire
      }).catch((error) => {
        console.error('Erreur lors du chargement de l\'image :', error);
      });
    },

      }
    }     
</script>

<style>
    
</style>