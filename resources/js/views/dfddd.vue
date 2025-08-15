
<template>
    <div class="content-wrapper">
      <div class="content-header">
          <div class="container-fluid">
            <v-card class="card mt-15">
      <v-card-text class="bg-primary" style="height:80px">
      <div class="fixed-header">
        <v-row>
        <v-col>
          <v-card-actions>
            <v-icon v-tooltip:top="'Add User'" @click="showUserForm" size="25" color="white" icon="mdi-plus-box"></v-icon>
  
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
  
        <v-col>
          <v-text-field
          v-model="searchName"
          label="Rechercher par nom"
          variant="outlined"
          required 
           ></v-text-field>
        </v-col>
  
        <v-col>
            <v-text-field
              v-model="startDate"
              label="Date de début"
              type="date"
              variant="outlined"
            ></v-text-field>
          </v-col>
          <v-col>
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
          <!-- <strong>Nombre d'éléments trouvés : {{ filteredTags.length }}</strong> -->
      </div>
        <v-table ref="dataTable" height="499" fixed-header>
  <thead>
    <tr>
      <th v-if="columnVisibility.id.isVisible" class="text-left bg-primary"><h4 class="text-white">ID</h4></th>
      <th v-if="columnVisibility.name.isVisible" class="text-center bg-primary"><h4 class="text-white">Name</h4></th>
      <th v-if="columnVisibility.tag_id.isVisible" class="text-right bg-primary"><h4 class="text-white">Role</h4></th>
      <th v-if="columnVisibility.phone.isVisible" class="text-right bg-primary"><h4 class="text-white">Phone</h4></th>
  
      <th v-if="columnVisibility.email.isVisible" class="text-left bg-primary"><h4 class="text-white">Email</h4></th>
      <th v-if="columnVisibility.actived.isVisible" class="text-center bg-primary"><h4 class="text-white">Status</h4></th>
      <th v-if="columnVisibility.created_at.isVisible" class="text-right bg-primary"><h4 class="text-white">created_at</h4></th>
      <th v-if="columnVisibility.actions.isVisible" class="text-right bg-primary"><h4 class="text-white">Actions</h4></th>
    </tr>
  </thead>
  <tbody>
    <!--<tr v-if="filteredTags.length === 0 && loadingComplete">
                  <td :colspan="Object.keys(columnVisibility).filter(key => columnVisibility[key].isVisible).length" class="text-center">
                    <h3>Aucun role trouvé.</h3>
                  </td>
                </tr>
   <!--  <tr v-for="tag in filteredTags" :key="tag.id" style="height: 20px;">
      <td v-if="columnVisibility.id.isVisible" class="text-left">{{ tag.id }}</td>
      <td v-if="columnVisibility.tagName.isVisible" class="text-center">{{ tag.tagName }}</td>
      <td v-if="columnVisibility.created_at.isVisible" class="text-right">{{ new Date(tag.created_at).toLocaleDateString() }}</td>
      <td v-if="columnVisibility.actions.isVisible" class="text-right">
        <v-icon size="25" color="primary" icon="mdi-pencil" @click="editTag(tag)"></v-icon> 
        <v-icon size="25" color="error" icon="mdi-delete-alert" @click="confirmDelete(tag.id, tag.name)"></v-icon>
      </td>
    </tr> -->
  </tbody>
        </v-table>
  
      </div>
      <v-progress-circular v-if="loading" indeterminate color="primary"></v-progress-circular>
      </v-card-text>
      
    </v-card>
  
    <v-dialog v-model="showDialog" max-width="700px" persistent>
  <v-card>
    <v-card-title>{{ dialogTitle }}</v-card-title>
    <v-card-text>
      <v-row>
        <v-col cols="6">
          <v-text-field
            v-model="userName"
            label="Name"
            variant="outlined"
            required
            :error-messages="errorMessages.name"
            @input="debouncedValidateUserName"
          ></v-text-field>
        </v-col>
  
        <v-col cols="6">
          <v-select
  v-model="selectedTagId"
  :items="tags"
  item-text="tagName"  
  item-value="id"
  label="Select Tag"
  variant="outlined"
  required
  @change="updateSelectedTagName"
  ></v-select>
  <p>Tag sélectionné : {{ selectedTagName }}</p>
      <!-- Affichez le nom du tag sélectionné -->
        
        </v-col>
  
        <v-col cols="6">
          <v-text-field
            v-model="userPhone"
            label="Phone"
            variant="outlined"
            required
            :error-messages="errorMessages.phone"
            @input="debouncedValidateUserPhone"
          ></v-text-field>
        </v-col>
  
        <v-col cols="6">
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
  
        <v-col cols="6">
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
  
        <v-col cols="6">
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
  
        <v-col cols="6">
          <v-text-field
            v-model="userActived"
            label="Actived"
            variant="outlined"
            required
            disabled="disabled"
            
          ></v-text-field>
        </v-col>
        
        <v-col cols="6">
          <v-btn :color="userActived ? 'green' : 'red'" @click="toggleUserActived">
            {{ userActived ? 'Activer' : 'Désactiver' }}
          </v-btn>
        </v-col>
      </v-row>
    </v-card-text>
    <v-card-actions>
      <v-btn
        color="primary"
        @click="saveUser"
        :disabled="isSaving"
      >Save</v-btn>
      <v-btn color="error" @click="closeDialog">Cancel</v-btn>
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
          showDialog: false,
          confirmDialog: false,
          dialogTitle: '',
  
          userName: '',
          selectedTagId: null,  // L'ID du tag sélectionné
          selectedTagName: '',   // Stocke le nom du tag sélectionné
          tag_id :null,
          
    
          userPhone: '',
          userEmail: '',
          userPassword: '',
          userPasswordConfirm: '',
          userActived: '',
  
          editingUser: null,
          loadingComplete: false, // Ajoutez cette variable
          
          errorMessages: {
                name: [],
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
        /* filteredTags() {
            return this.tags.filter(tag => {
                const tagDate = new Date(tag.created_at); // Champ de date de création
                const start = new Date(this.startDate);
                const end = new Date(this.endDate);
  
                const isWithinRange = 
                (!this.startDate || tagDate >= start) && 
                (!this.endDate || tagDate <= end);
                
                return (
                tag.name.toLowerCase().includes(this.searchName.toLowerCase()) && 
                isWithinRange
                );
            });
        }, */
  
        computed: {
          selectedTagName() {
      if (!Array.isArray(this.tags) || this.tags.length === 0) {
        return ''; // Renvoie une chaîne vide si tags n'est pas valide
      }
      const tag = this.tags.find(t => t.id === this.selectedTagId);
      return tag ? tag.tagName : '';
    },
  },
        },
         created() {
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
        },
        mounted() {
  this.loadTags();
  }, 
        methods: {
  
          loadTags() {
      console.log('Chargement des tags...');
      axios.get('/api/tags')
        .then(response => {
          console.log('Réponse complète:', response); // Vérifiez la structure
          this.tags = response.data; // Assurez-vous que c'est bien le bon chemin
          console.log('Tags chargés:', this.tags); // Vérifiez les données ici
        })
        .catch(error => {
          console.error('Erreur lors du chargement des tags:', error);
        });
    },
    updateSelectedTagName() {
      const tag = this.tags.find(t => t.id === this.selectedTagId);
      this.selectedTagName = tag ? tag.tagName : '';
    },
          /* fetchTags() {
      this.loading = true;
      return axios.get('/api/tags')
        .then(response => {
        this.tags = response.data;
        console.log('Fetched tags:', this.tags);
        })
        .catch(error => {
        console.error('Error fetching tags:', error);
        })
        .finally(() => {
        this.loading = false;
        this.loadingComplete = true;
        console.log('Loading complete:', this.loadingComplete);
        });
      }, */
  
      fetchTags() {
      axios.get('/api/tags')
        .then(response => {
          // Assurez-vous de mapper correctement les données
          this.tags = tags; // Utilisez 'tags' pour accéder aux objets
          console.log('Tags loaded:', this.tags);
        })
        .catch(error => {
          console.error('Error loading tags:', error);
        });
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
        showUserForm() {
        this.dialogTitle = 'Add User';
        this.userName = '';
        this.selectedTag = null;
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
        
        this.showDialog = true;
        localStorage.setItem('dialogOpen', 'true'); // Enregistre l'état
        localStorage.removeItem('userName'); // Supprime les anciennes 
        localStorage.removeItem('selectedTag');
        localStorage.removeItem('userPhone');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userPassword');
        localStorage.removeItem('userPasswordConfirm');
        localStorage.removeItem('userActived');
        localStorage.removeItem('dialogTitle');
      }, 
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
      // Supprimer les espaces en début et en fin et vérifier l'unicité
      const trimmedUserName = this.userName.trim();
      const isDuplicate = this.users.some(user => user.userName.trim().toLowerCase() === trimmedUserName.toLowerCase());
      if (isDuplicate) {
        this.errorMessages.name.push('Le nom doit être unique.');
      }
    },
    validateUserPhone() {
      this.errorMessages.phone = [];
      // Vérifier si le champ est vide
      if (!this.userPhone.trim()) {
        this.errorMessages.phone.push('Le champ ne peut pas être vide.');
      }
      // Supprimer les espaces en début et en fin et vérifier l'unicité
      const trimmedUserPhone = this.userPhone.trim();
      const isDuplicate = this.users.some(user => user.userPhone.trim().toLowerCase() === trimmedUserPhone.toLowerCase());
      if (isDuplicate) {
        this.errorMessages.phone.push('le phone doit être unique.');
      }
    },
    validateUserEmail() {
      this.errorMessages.email = [];
      // Vérifier si le champ est vide
      if (!this.userEmail.trim()) {
        this.errorMessages.email.push('Le champ ne peut pas être vide.');
      }
      // Supprimer les espaces en début et en fin et vérifier l'unicité
      const trimmedUserEmail = this.userEmail.trim();
      const isDuplicate = this.users.some(user => user.userEmail.trim().toLowerCase() === trimmedUserEmail.toLowerCase());
      if (isDuplicate) {
        this.errorMessages.email.push('L\'email doit être unique.');
      }
    },
    validateUserPasswordConfirm() {
      this.errorMessages.passwordConfirm = [];
      // Vérifier si le champ est vide
      if (!this.userPasswordConfirm.trim()) {
        this.errorMessages.passwordConfirm.push('Le champ ne peut pas être vide.');
      }
      if (this.UserPasswordConfirm !== this.UserPassword) {
        this.errorMessages.passwordConfirm.push('Les mots de passe ne correspondent pas.');
      }
      // Supprimer les espaces en début et en fin et vérifier l'unicité
      const trimmedUserPasswordConfirm = this.userPasswordConfirm.trim();
      const isDuplicate = this.users.some(user => user.userPasswordConfirm.trim().toLowerCase() === trimmedUserPasswordConfirm.toLowerCase());
      if (isDuplicate) {
        this.errorMessages.passwordConfirm.push('Le password doit être unique.');
      }
    },
    validateUserPassword() {
      this.errorMessages.password = [];
      // Vérifier si le champ est vide
      if (!this.userPassword.trim()) {
        this.errorMessages.password.push('Le champ ne peut pas être vide.');
      }
      // Supprimer les espaces en début et en fin et vérifier l'unicité
      const trimmedUserPassword = this.userPassword.trim();
      const isDuplicate = this.users.some(user => user.userPassword.trim().toLowerCase() === trimmedUserPassword.toLowerCase());
      if (isDuplicate) {
        this.errorMessages.password.push('Le password doit être unique.');
      }
    },
        /* handleEnter() {
          this.validateTagName();
          if (this.errorMessages.length === 0) {
          this.saveTag();
          }
        }, */
        saveUser() {
    this.validateUserName();
    this.validateUserPhone();
    this.validateUserEmail();
    this.validateUserPassword();
    this.validateUserPasswordConfirm();
  
    // Vérifier s'il y a des erreurs de validation
    if (this.errorMessages.name.length > 0 || 
        this.errorMessages.phone.length > 0 || 
        this.errorMessages.email.length > 0 || 
        this.errorMessages.password.length > 0 || 
        this.errorMessages.passwordConfirm.length > 0) {
        return;
    }
  
    
    // Préparer les données à envoyer
    const data = {
        userName: this.userName,
        userPhone: this.userPhone,
        userEmail: this.userEmail,
        userPassword: this.userPassword,
        userActived: this.userActived,
        tag_id: this.selectedTag, // Assurez-vous que `selectedTag` correspond à l'ID du tag
    };
    
    this.isSaving = true; // Désactiver le bouton
  
    // Vérifier si nous sommes en mode édition ou ajout
    if (this.editingUser) {
      axios.put(`/api/users/${this.editingUser.id}`, data)
        .then(response => {
          const index = this.users.findIndex(user => user.id === this.editingUser.id);
          if (index !== -1) {
            this.users[index] = response.data; // Mettre à jour l'utilisateur dans la liste
          }
          notify('Update Success');
        })
        .catch(error => {
          console.error('Error updating user:', error);
        })
        .finally(() => {
          this.isSaving = false; // Réactiver le bouton
          this.closeDialog();
        });
    } else {
      axios.post('/api/users', data)
        .then(response => {
          this.users.push(response.data); // Ajouter le nouvel utilisateur à la liste
          notify('User Created Success');
        })
        .catch(error => {
          console.error('Error creating User:', error);
        })
        .finally(() => {
          this.isSaving = false; // Réactiver le bouton
          this.closeDialog();
        });
    }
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