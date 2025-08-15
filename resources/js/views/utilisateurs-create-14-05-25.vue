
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
          <v-icon v-tooltip:top="'Add User'" @click="showUserForm = true" size="25" color="white" icon="mdi-plus-box"></v-icon>

          <!--<v-icon v-tooltip:top="'Export Excel'" @click="exportToExcel" size="25" color="white" icon="mdi-microsoft-excel"></v-icon>

          <v-icon v-tooltip:top="'Imprimer ou Export_Pdf'" @click="printTable" size="25" color="white" icon="mdi-printer-wireless"></v-icon> -->


              <v-btn-toggle v-model="selectedColumns" multiple>
                    <!-- <v-btn @click="toggleColumnVisibility('id')">ID</v-btn>
                    <v-btn @click="toggleColumnVisibility('tagName')">Tag Name</v-btn>
                    <v-btn @click="toggleColumnVisibility('created_at')">Date</v-btn>
                    <v-btn @click="toggleColumnVisibility('actions')">Actions</v-btn> -->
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
                              <v-list-item @click="toggleColumnVisibility('tag_id')">
                                    <v-list-item-title>Role</v-list-item-title>
                              </v-list-item>
                              <v-list-item @click="toggleColumnVisibility('phone')">
                                    <v-list-item-title>Phone</v-list-item-title>
                              </v-list-item>
                              <v-list-item @click="toggleColumnVisibility('email')">
                                    <v-list-item-title>Email</v-list-item-title>
                              </v-list-item>
                              <v-list-item @click="toggleColumnVisibility('actived')">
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
    <th v-if="columnVisibility.tag_id.isVisible" class="text-center bg-primary"><h4 class="text-white">Role</h4></th>
    <th v-if="columnVisibility.phone.isVisible" class="text-center bg-primary"><h4 class="text-white">Phone</h4></th>

    <th v-if="columnVisibility.email.isVisible" class="text-center bg-primary"><h4 class="text-white">Email</h4></th>
    <th v-if="columnVisibility.actived.isVisible" class="text-center bg-primary"><h4 class="text-white">Status</h4></th>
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
  <!-- <tr v-for="user in filteredUsers" :key="user.id" style="height: 20px;">
    <td v-if="columnVisibility.id.isVisible" class="text-left">{{ user.id }}</td>
    <td v-if="columnVisibility.name.isVisible" class="text-center">{{ user.name }}</td>
    <td v-if="columnVisibility.tag_id.isVisible" class="text-center">{{ getTagName(user.tag_id) }}</td>
    <td v-if="columnVisibility.phone.isVisible" class="text-center">{{ user.phone }}</td>
    <td v-if="columnVisibility.email.isVisible" class="text-center">{{ user.email }}</td>
    <td v-if="columnVisibility.actived.isVisible" class="text-center">{{ user.actived ? 'Active' : 'Inactive' }}</td>
    <td v-if="columnVisibility.created_at.isVisible" class="text-center">{{ new Date(user.created_at).toLocaleDateString() }}</td>
    <td v-if="columnVisibility.actions.isVisible" class="text-right">
        <v-icon size="25" color="primary" icon="mdi-pencil" ></v-icon> 
        <v-icon size="25" color="error" icon="mdi-delete-alert" ></v-icon>
    </td>
</tr> -->
</tbody>
      </v-table>

    </div>
    <v-progress-circular v-if="loading" indeterminate color="primary"></v-progress-circular>
    </v-card-text>
    
  </v-card>

  <v-dialog v-model="showUserForm" max-width="700px" persistent>
      <v-card>
          <v-card-title>{{ dialogTitle }}</v-card-title>
          
          <v-card-text>
              <!-- <v-form @submit.prevent>  -->
                <v-row justify="space-around">
                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="userName"
                      label="Name"
                      type="name"
                      variant="outlined"
                      required 
                      :error-messages="errorMessages.name"
                      @input="debouncedValidateUserName"
                    ></v-text-field>
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="selectedTagName"
                      label="Selected Tag"
                      variant="outlined"
                      readonly
                      :error-messages="errorMessages.tag_id"
                      @input="debouncedValidateUserSelectedTag"
                    ></v-text-field>
                    <!-- :error-messages="errorMessages.tag_id"
                      @input="debouncedValidateUserSelectedTag" -->
                          <!-- <v-btn @click="showTagModal = true">Ouvrir Modal</v-btn> -->
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="userPhone"
                      label="Phone"
                      variant="outlined"
                      required
                      :error-messages="errorMessages.phone"
                      @input="debouncedValidateUserPhone"
                    ></v-text-field>
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="userEmail"
                      label="Email"
                      variant="outlined"
                      required
                      type="email"
                      :error-messages="errorMessages.email"
                      @input="debouncedValidateUserEmail"
                    ></v-text-field>
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="userPassword"
                      label="Mot de passe"
                      variant="outlined"
                      required
                      type="password"
                      :error-messages="errorMessages.password"
                      @input="debouncedValidateUserPassword"
                    ></v-text-field>
                  </v-col>

                  <v-col cols="12" md="6">
                    <v-text-field
                      v-model="userPasswordConfirm"
                      label="Confirmer le mot de passe"
                      variant="outlined"
                      required
                      type="password"
                      :error-messages="errorMessages.passwordConfirm"
                      @input="debouncedValidateUserPasswordConfirm"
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
                      <v-btn :color="userActived ? 'green' : 'red'" @click="toggleUserActived">
                        {{ userActived ? 'Activer' : 'Désactiver' }}
                      </v-btn>
                    </v-col>
                    <v-col cols="6" md="3">
                      <v-btn @click="showTagModal = true">Select Role</v-btn>
                    </v-col>
                  
                </v-row>

                <v-card-actions>
                  <v-btn color="primary" @click="saveUser" :disabled="isSaving">Save</v-btn>
                  <v-btn color="error" @click="showUserForm = false">Cancel</v-btn>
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

    
      <v-dialog v-model="showTagModal" width="auto" scrollable persistent>
        <v-card class="bg-primary" prepend-icon="mdi-alpha-r-circle" title="Selection du Role">
          <v-divider class="mt-3"></v-divider>
          <v-card-text class="px-4" style="height: 300px;">
            <v-radio-group v-model="selectedTagId" @change="validateUserSelectedTag" messages="Selection du role de l'utilisateur">
              <v-radio
              v-for="tag in tags"
              :key="tag.id"
              :label="tag.tagName"
              :value="tag.id" 
            ></v-radio>
            </v-radio-group>
          </v-card-text>
          <v-divider></v-divider>
          <v-card-actions>
            <v-btn @click="confirmSelection">Confirmer</v-btn>
            <v-btn @click="closeShowTagModal">Fermer</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    
  <!-- <v-dialog v-model="confirmDialog" max-width="400" persistent ref="confirmDialog">
    <v-card>
    <v-card-title class="headline">Confirmer la suppression</v-card-title>
    <v-card-text>
      Êtes-vous sûr de vouloir supprimer ce role "{{ tagToDeleteName }}" ?
    </v-card-text>
    <v-card-actions>
      <v-spacer></v-spacer>
      <v-btn color="green" text @click="deleteTagConfirmed">OK</v-btn>
      <v-btn color="red" text @click="confirmDialog = false">Annuler</v-btn>
    </v-card-actions>
    </v-card>
  </v-dialog> -->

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

    import { shallowRef } from 'vue'
    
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
        tags: [],
        users: [],
        selectedColumns: [], // Initialisez cette propriété
        showDialog: false,
        confirmDialog: false,
        dialogTitle: '',

      row: {
        tags: [],          // Tags sélectionnés
      },

        
        selectedTagId: null, // Pour stocker l'ID du tag sélectionné
        selectedTagName: '',   // Stocke le nom du tag sélectionné
        tag_id :null,
        showDialog: false,
      showTagModal: false,

      showUserForm : shallowRef(false),
        dialog2 : shallowRef(false),
        selectedTagName : shallowRef(''), // Initialiser la variable

        editingUser: null,
        loadingComplete: false, // Ajoutez cette variable
        
        userName: '',
        userPhone: '',
        userEmail: '',
        userPassword: '',
        userPasswordConfirm: '',
        userActived: '',

        errorMessages: {
              name: [],
              tag_id: [],
              phone: [],
              email: [],
              actived: [],
              password: [],
              passwordConfirm: [],
          },
        loading: false,
        searchName: '',
        userToDelete: null,

        isSaving: false, // Propriété pour contrôler l'état du bouton

        userToDeleteName: '', // Ajoutez cette propriété

        startDate: '',
        endDate: '',

        columnVisibility: {
        id: {label: 'ID',isVisible: true,},
        name: {label: 'Name',isVisible: true,},
        tag_id: {label: 'Role',isVisible: true,},
        phone: {label: 'phone',isVisible: true,},
        email: {label: 'email',isVisible: true,},
        actived: {label: 'Status',isVisible: true,},
        created_at: {label: 'Date',isVisible: true,},
        actions: {label: 'Actions',isVisible: true,},
      },

      };
      },
      computed: {
      filteredUsers() {
          return this.users.filter(user => {
              const tagDate = new Date(user.created_at); // Champ de date de création
              const start = new Date(this.startDate);
              const end = new Date(this.endDate);

              const isWithinRange = 
              (!this.startDate || tagDate >= start) && 
              (!this.endDate || tagDate <= end);
              
              return (
              user.name.toLowerCase().includes(this.searchName.toLowerCase()) && 
              isWithinRange
              );
          });
      },

      
        /* selectedTagName() {
          if (!Array.isArray(this.tags) || this.tags.length === 0) {
            return ''; // Renvoie une chaîne vide si tags n'est pas valide
          }
          const tag = this.tags.find(t => t.id === this.selectedTagId);
          return tag ? tag.tagName : '';
        }, */



        /* api validator */
              
        /* api validator */

      },
       created() {
        this.fetchUsers(); // Récupérer les utilisateurs dès que le composant est monté
              //this.fetchTags()
              //.then(() => {
              //this.loadColumnVisibility: il sagit de la fonction 
              //this.checkDialogState(); // Vérifie l'état du dialogue au chargement
              //this.checkConfirmDialogState(); // Vérifie l'état du dialogue de confirmation
              //this.loadConfirmDialogState(); //(afficher nom a la supression)
              //});
              this.fetchTags();
          this.debouncedValidateUserName = debounce(this.validateUserName, 300);
          this.debouncedValidateUserPhone = debounce(this.validateUserPhone, 300);
          this.debouncedValidateUserEmail = debounce(this.validateUserEmail, 300);
          this.debouncedValidateUserPassword = debounce(this.validateUserPassword, 300);
          this.debouncedValidateUserPasswordConfirm = debounce(this.validateUserPasswordConfirm, 300);
          this.debouncedValidateUserSelectedTag = debounce(this.validateUserSelectedTag, 300);
          
      },
      
      methods: {
          /* selectTag(tag) {
            if (tag && tag.tagName) { // Vérifiez si tag et la propriété existent
              this.selectedTagName = tag.tagName;
            } else {
              console.error('Tag invalide :', tag);
            }
            //this.closeTagModal(); 
          }, */

          confirmSelection() {
            const selectedTag = this.tags.find(tag => tag.id === this.selectedTagId)
            if (selectedTag) {
              this.selectedTagName = selectedTag.tagName // Mettre à jour le champ texte
            }
            this.showTagModal = false // Fermer le modal
            console.log('Tag sélectionné:', this.selectedTagId);
          },
          closeShowTagModal(){
            this.selectedTagId = null; // Ou la valeur par défaut souhaitée
            this.validateUserSelectedTag(); // Revalider après annulation
            this.showTagModal = false // Fermer le modal
          },
        fetchUsers() { 
    this.loading = true;
    this.loadingComplete = false;
    return axios.get('/api/users')
        .then(response => {
            // Vérifiez si la réponse est correcte
            if (response.status === 200 && response.data.users && Array.isArray(response.data.users)) {
                this.users = response.data.users; // Stockez les utilisateurs
                console.log('Fetched users:', this.users);
            } else {
                console.error('La réponse n\'est pas un tableau :', response.data);
            }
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

    fetchTags() {
  axios.get('/api/tags')
    .then(response => {
      // Assurez-vous que chaque tag a une propriété 'name' que vous pouvez utiliser
      this.tags = response.data; // Chaque élément doit être un objet avec 'name' ou autre propriété
      console.log('Tags chargés :', this.tags);
    })
    .catch(error => {
      console.error('Erreur lors du chargement des tags :', error);
    });
},

getTagName(tagId) {
        const tag = this.tags.find(t => t.id === tagId);
        return tag ? tag.tagName : 'Unknown'; // Return 'Unknown' if tag is not found
},

    

    toggleColumnVisibility(column) {
      this.columnVisibility[column].isVisible = !this.columnVisibility[column].isVisible;
    },
    toggleUserActived() {
    this.userActived = !this.userActived;  // Basculer l'état
  },

    /* checkDialogState() {
    const dialogState = localStorage.getItem('dialogOpen');
    if (dialogState) {
      this.showDialog = true;
      this.name = localStorage.getItem('Name') || '';
      this.dialogTitle = localStorage.getItem('dialogTitle') || 'Add Tag';
      const tagId = localStorage.getItem('tagId');
      console.log('Retrieved tag ID:', tagId);
      
      if (tagId) {
      this.editingTag = this.tags.find(tag => tag.id == tagId);
      console.log('Editing Tag:', this.editingTag);
      }
    }
    }, */
    /* checkConfirmDialogState() {
      const confirmDialogState = localStorage.getItem('confirmDialogOpen');
      const storedTagId = localStorage.getItem('tagToDelete');
      
      if (confirmDialogState && storedTagId) {
        this.tagToDelete = storedTagId; // Récupère l'ID du tag
        const tag = this.tags.find(t => t.id === this.tagToDelete);
        if (tag) {
          this.tagToDeleteName = tag.tagName; // Récupère le nom du tag
          this.confirmDialog = true; // Ouvre le dialogue de confirmation
        }
      } else {
        // Réinitialisez l'état si aucune action n'est requise
        this.confirmDialog = false;
        this.tagToDelete = null;
        this.tagToDeleteName = '';
      }
    }, */
       /* showUserForm() {
      this.dialogTitle = 'Add User';
      this.userName = '';
      this.selectedTagName = '';
      this.userPhone = '';
      this.userEmail = '';
      this.userPassword= '';
      this.userPasswordConfirm= '';
      this.userActived = '';

      this.editingUser = null;
      
      this.errorMessages= {
              name: [],
              phone: [],
              email: [],
              actived: [],
              password: [],
              passwordConfirm: [],
          };
      
      this.showUserForm = true;
      localStorage.setItem('dialogOpen', 'true'); // Enregistre l'état
      localStorage.removeItem('userName'); // Supprime les anciennes 
      localStorage.removeItem('selectedTag');
      localStorage.removeItem('userPhone');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userPassword');
      localStorage.removeItem('userPasswordConfirm');
      localStorage.removeItem('userActived');
      localStorage.removeItem('dialogTitle');
    },  */

    
    /* editTag(tag) {
      this.dialogTitle = 'Edit Tag';
      this.tagName = tag.tagName; // Définit le nom du tag à modifier
      this.editingTag = tag; // Définit l'objet du tag en cours d'édition
      this.errorMessages = [];
      this.showDialog = true; // Ouvre le dialogue
    
      // Enregistrer l'état dans localStorage
      localStorage.setItem('dialogOpen', 'true'); // Enregistre l'état
      localStorage.setItem('tagName', tag.tagName); // Enregistre le nom du tag
      localStorage.setItem('dialogTitle', this.dialogTitle); // Enregistre le titre
      localStorage.setItem('tagId', tag.id); // Enregistre l'ID du tag
    }, */
      /* confirmDelete(tagId, tagName) {
        
        const tag = this.tags.find(t => t.id === tagId); //(afficher nom a la supression)
        if (tag) { //(afficher nom a la supression)
          this.tagToDelete = tagId;
          this.tagToDeleteName = tag.tagName; // Stockez le nom du tag à supprimer(afficher nom a la supression)
          this.confirmDialog = true;
          
          localStorage.setItem('confirmDialogOpen', 'true');
          localStorage.setItem('tagToDelete', tagId);
          localStorage.setItem('tagToDeleteName', tag.tagName);
        }
      }, */

      /* deleteTagConfirmed() {
        axios.delete(`/api/tags/${this.tagToDelete}`)
        .then(() => {
          // Mettez à jour l'état local immédiatement
          this.tags = this.tags.filter(tag => tag.id !== this.tagToDelete);
          notify('Delete Success');

          // À ce moment, vous pouvez décider de retirer ou non les éléments de localStorage
          localStorage.removeItem('confirmDialogOpen'); // Supprime l'état
          //this.tagToDelete = null;
          localStorage.removeItem('tagToDelete'); // Supprime l'ID du tag
        })
        .catch(error => {
          console.error('Error deleting tag:', error);
          notifyError('Error deleting tag');
        })
        .finally(() => {
          //this.confirmDialog = false;
          this.closeConfirmDialog(); // Ferme le dialogue
          // Réinitialisez les valeurs si nécessaire
          this.tagToDelete = null; // Réinitialisez l'ID du tag
        });
      }, */
    validateUserName() {
      this.errorMessages.name = [];
      // Vérifier si le champ est vide
      if (!this.userName.trim()) {
        this.errorMessages.name.push('Le champ ne peut pas être vide.');
      }
    },
  validateUserPhone() {
        this.errorMessages.phone = [];
        if (!this.userPhone.trim()) {
            this.errorMessages.phone.push('Le champ ne peut pas être vide.');
        }
    },
 validateUserEmail() {
        this.errorMessages.email = [];
        if (!this.userEmail.trim()) {
            this.errorMessages.email.push('Le champ ne peut pas être vide.');
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(this.userEmail)) {
            this.errorMessages.email.push('L\'email n\'est pas valide.');
        }
    },
  validateUserPasswordConfirm() {
    this.errorMessages.passwordConfirm = [];
    // Vérifier si le champ est vide
    if (!this.userPasswordConfirm.trim()) {
      this.errorMessages.passwordConfirm.push('Le champ ne peut pas être vide.');
    }
    this.errorMessages.passwordConfirm = [];
        if (this.userPasswordConfirm !== this.userPassword) {
            this.errorMessages.passwordConfirm.push('Les mots de passe ne correspondent pas.');
        }
  },
 validateUserPassword() {
        this.errorMessages.password = [];
        if (!this.userPassword.trim()) {
            this.errorMessages.password.push('Le champ ne peut pas être vide.');
        }
    },
  validateUserSelectedTag(){
    this.errorMessages.tag_id = []; // Réinitialiser les messages d'erreur
    if (this.selectedTagId === null || this.selectedTagId === '') {
      this.errorMessages.tag_id.push('Le champ ne peut pas être vide.');
    /* console.warn('tag_id est requis mais est undefined.');
    return; */
}
  },
      /* handleEnter() {
        this.validateTagName();
        if (this.errorMessages.length === 0) {
        this.saveTag();
        }
      }, */
      saveUser() {
    // Valider les entrées utilisateur
    this.validateUserName();
    this.validateUserPhone();
    this.validateUserEmail();
    this.validateUserPassword();
    this.validateUserPasswordConfirm();
    this.validateUserSelectedTag();

    // Vérifier les erreurs de validation
    if (Object.values(this.errorMessages).flat().length > 0) {
            return; // Prevent saving if there are validation errors
        }

    // Vérifier si tag_id est défini
    if (!this.selectedTagId) {
        console.warn('tag_id est requis mais est undefined.');
        return;
    }

    // Préparer les données à envoyer
    const data = {
        userName: this.userName,
        userPhone: this.userPhone,
        userEmail: this.userEmail,
        userPassword: this.userPassword,
        userPassword_confirmation: this.userPasswordConfirm, // Utilisez ce nom
        userActived: this.userActived === true, // Assurez-vous que c'est un boolean
        tag_id: this.selectedTagId,
    };

    console.log('Données à envoyer:', data);

    this.isSaving = true; // Désactiver le bouton

    axios.post('/api/users', data)
        .then(response => {
            this.users.push(response.data);
            notify('Utilisateur créé avec succès');
        })
        .catch(error => {
            console.error('Erreur lors de la création de l\'utilisateur:', error.response.data);
            notifyError('Erreur lors de la création de l\'utilisateur: ' + (error.response.data.message || 'Erreur inconnue'));
        })
        .finally(() => {
            this.isSaving = false; // Réactiver le bouton
            console.log('Mot de passe:', this.userPassword);
console.log('Confirmation du mot de passe:', this.userPasswordConfirm);
            /* this.closeDialog(); */
        });
},
      closeDialog() {
      this.showDialog = false;
      localStorage.removeItem('dialogOpen'); // Supprime l'état
      localStorage.removeItem('userName'); // Supprime les 
      localStorage.removeItem('selectedTag');
      localStorage.removeItem('userPhone');
      localStorage.removeItem('userEmail');
      localStorage.removeItem('userPassword');
      localStorage.removeItem('userPasswordConfirm');
      localStorage.removeItem('userActived');
      localStorage.removeItem('dialogTitle');
      localStorage.removeItem('userId'); // Supprime l'ID du tag
    },
    /* closeConfirmDialog() {
      this.confirmDialog = false;
      this.tagToDeleteName = ''; // Réinitialisez le nom(afficher nom a la supression)
      localStorage.removeItem('confirmDialogOpen'); // Supprime l'état
      localStorage.removeItem('tagToDelete'); // Supprime l'ID du tag
      localStorage.removeItem('tagToDeleteName');// Réinitialisez le nom(afficher nom a la supression)
    }, */
    /* loadConfirmDialogState() {//(afficher nom a la supression)
      const dialogState = localStorage.getItem('confirmDialogOpen');
      const tagId = localStorage.getItem('tagToDelete');
      const tagName = localStorage.getItem('tagToDeleteName');
      if (dialogState && tagId && tagName) {
        const tag = this.tags.find(t => t.id === tagId);
        if (tag) {
          this.confirmDialog = true;
          this.tagToDelete = tagId;
          this.tagToDeleteName = tagName;
        } else {
          this.confirmDialog = false; // Fermez le dialogue si le tag n'existe pas
        }
      }
    }, */
    
    // Nouveaux Méthodes pour l'Exportation et l'Impression
    /* exportToExcel() {
    // Utiliser les tags filtrés
    const filteredTags = this.filteredTags; // Remplacez par la méthode appropriée si nécessaire

    // Vérifier s'il y a des tags à exporter
    if (filteredTags.length === 0) {
      notifyError('Aucun tag à exporter sur Excel!!!');
      return;
    }

    // Créer une feuille de calcul
    const ws = XLSX.utils.json_to_sheet(filteredTags);
    
    // Créer un nouveau classeur et ajouter la feuille
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Tags');

    // Écrire le fichier Excel
    XLSX.writeFile(wb, 'tags.xlsx');
  }, */
      
  /* getBase64Image(url) {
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
      }, */

      /* printTable() {
    const printContent = this.$refs.dataTable.$el.cloneNode(true);
    const actionColumn = printContent.querySelectorAll('th:nth-child(n+6), td:nth-child(n+6)');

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
            <title>Liste des Roles</title>
            <style>
              head{
                background-color: #000000;
              }
              body {
                font-family: Arial, sans-serif;
                margin: 20px;
                text-align: center;
                background-color: #ffffff; // Fond blanc 
              }
              .header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 20px;
              }
              .logo {
                width: 250px; // Ajustez la taille selon vos besoins 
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
                position: fixed; // Fixe le footer en bas 
                  bottom: 0; // Positionne le footer en bas de la page 
                  left: 0;
                  right: 0;
                  height: 40px; // Hauteur fixe du footer 
                  font-size: 9px; // Taille de la police 
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  padding: 5px 10px; // Réduisez le remplissage 
                  background-color: #fff; // Couleur de fond du pied de page 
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
  }, */

      },
    }
</script>

<style scoped>
  
</style>