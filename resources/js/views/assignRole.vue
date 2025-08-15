<template>
    <div class="content-wrapper">
      <div class="content-header">
          <div class="container-fluid">
            <v-card class="card mt-15">
      <v-card-text class="bg-primary" style="height:80px">
      <div class="fixed-header">
            <v-row justify="space-around">
                    
                        <v-col cols="6" md="3">
                          <v-btn color="black" @click="showTagModal = true">Select Role</v-btn>
                        </v-col>
                        
                        <v-col cols="6" md="3">
                          <v-text-field
                            v-model="selectedTagName"
                            label="Selected Tag"
                            variant="outlined"
                            readonly
                          ></v-text-field>
                        </v-col>
                     

                        <v-dialog v-model="showTagModal" transition="dialog-bottom-transition" width="auto" scrollable >
                          <v-card class="bg-primary" prepend-icon="mdi-alpha-r-circle" title="Selection du Role">
                            <!-- <v-divider class="mt-3"></v-divider> -->
                            <v-card-text class="px-4" style="height: 250px;">
                              <v-radio-group v-model="selectedTagId" @change="validateUserSelectedTag" messages="Selection du role de l'utilisateur" ref="radioGroup">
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
                                        
                      
                
                
            </v-row>
      </div>
      </v-card-text>
      <v-card-text>
      <div class="table-container" style="height:510px">

      
        <v-table ref="dataTable" height="499" fixed-header>
            <thead>
                <tr>
                    <th class="text-left bg-primary"><h4 class="text-white">Resource Name</h4></th>
                    <th class="text-left bg-primary"><h4 class="text-white">Read</h4></th>
                    <th class="text-left bg-primary"><h4 class="text-white">Write</h4></th>
                    <th class="text-left bg-primary"><h4 class="text-white">Update</h4></th>
                    <th class="text-left bg-primary"><h4 class="text-white">Delete</h4></th>
                </tr>
            </thead>
            <tbody>
    <tr v-for="resource in resources" :key="resource.resourceName" style="height: 20px;">
        <td class="text-left">{{ resource.resourceName }}</td>
        <td class="text-center"><v-checkbox v-model="resource.read" color="primary"></v-checkbox></td>
        <td class="text-center"><v-checkbox v-model="resource.write" color="primary"></v-checkbox></td>
        <td class="text-center"><v-checkbox v-model="resource.update" color="primary"></v-checkbox></td>
        <td class="text-center"><v-checkbox v-model="resource.delete" color="primary"></v-checkbox></td>
    </tr>
</tbody>
        </v-table>

      </div>
      <v-btn color="primary" v-if="hasPermission('assign_roles', 'write')" @click="assignRoles">Assign Roles</v-btn>
      <v-progress-circular v-if="loading" indeterminate color="primary"></v-progress-circular>
      </v-card-text>
      
    </v-card>

          </div>
      </div>
    </div>
</template>

<script>
      import { ref } from 'vue';
      import axios from 'axios';
      import { toast } from 'vue3-toastify';
      import { debounce } from 'lodash';
      
      
      
      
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
        name: "assignRole",
      
        data() { 
        return {
          
          tags: [],
          selectedTag: null, // ID du tag sélectionné
          loading: false,

          showTagModal: false,
          selectedTagId: null, // Pour stocker l'ID du tag sélectionné
          selectedTagName: '',   // Stocke le nom du tag sélectionné
          tagId :null,

          errorMessages: {
              tagId: [],
          },
           errorMessage: '',

         userPermissions: [],
          
          resources: [
            {resourceName: 'Roles', read: false, write: false, update: false, delete: false, name: 'Tags'},
            {resourceName: 'Users', read: false, write: false, update: false, delete: false, name: 'Utilisateurs'},
            {resourceName: 'assign_roles', read: false, write: false, update: false, delete: false, name: 'assignRole'},
          ]
        };
        },
        computed: {
            
        },
        created() {
          this.fetchTags()
         
      
        },
        methods: {

          fetchTags() {
        axios.get('/tagsfech')
            .then(response => {
                this.tags = response.data;
                console.log('Tags chargés :', this.tags);
            })
            .catch(error => {
                console.error('Erreur lors de la récupération des tags:', error);
            });
    },

    fetchPermissions() {
    this.errorMessage = ''; // Réinitialiser le message d'erreur
    if (this.selectedTagId) {
        axios.get(`/tags/${this.selectedTagId}/permissions`)
            .then(response => {
                console.log('Permissions récupérées :', response.data);
                // Mettez à jour les permissions dans le tableau des ressources
                this.resources.forEach(resource => {
                    const permission = response.data.find(p => p.resource_name === resource.resourceName);
                    if (permission) {
                        resource.read = permission.read === 1; // Convertir 0/1 en booléen
                        resource.write = permission.write === 1;
                        resource.update = permission.update === 1;
                        resource.delete = permission.delete === 1;
                    } else {
                        // Réinitialisez à false si aucune permission n'est trouvée
                        resource.read = false;
                        resource.write = false;
                        resource.update = false;
                        resource.delete = false;
                    }
                });
            })
            .catch(error => {
                console.error('Erreur lors de la récupération des permissions :', error);
                if (error.response) {
                    console.error('Détails de l\'erreur :', error.response.data);
                } else if (error.request) {
                    console.error('Aucune réponse reçue du serveur :', error.request);
                } else {
                    console.error('Erreur :', error.message);
                }
            });
    }
},

    confirmSelection() {
        const selectedTag = this.tags.find(tag => tag.id === this.selectedTagId);
        if (selectedTag) {
            this.selectedTagName = selectedTag.tagName; // Mettre à jour le champ texte
            this.fetchPermissions(); // Récupérer les permissions du tag sélectionné
        }
        this.showTagModal = false; // Fermer le modal
        console.log('Tag sélectionné:', this.selectedTagId);
    },

          validateUserSelectedTag(){
                this.errorMessages.tag_id = []; // Réinitialiser les messages d'erreur
                if (this.selectedTagId === null || this.selectedTagId === '') {
                    this.errorMessages.tag_id.push('Le champ ne peut pas être vide.');
                }
            },

          /* confirmSelection() {
              const selectedTag = this.tags.find(tag => tag.id === this.selectedTagId)
              if (selectedTag) {
                this.selectedTagName = selectedTag.tagName // Mettre à jour le champ texte
              }
              this.showTagModal = false // Fermer le modal
              console.log('Tag sélectionné:', this.selectedTagId);
          }, */

          closeShowTagModal(){
            this.selectedTagId = null; // Ou la valeur par défaut souhaitée
            this.selectedTagName= '';
            this.validateUserSelectedTag(); // Revalider après annulation
            this.showTagModal = false // Fermer le modal
          },

        assignRoles() {
          //tag_id: this.selectedTagId,
          console.log("Valeur de selectedTag :", this.selectedTagId);
    if (!this.selectedTagId) {
        toast.error('Veuillez sélectionner un tag.');
        return;
    }
    /* console.log("Tag sélectionné :", this.selectedTag); */

    const permissions = this.resources.map(resource => ({
        resourceName: resource.resourceName,
        permissions: {
            read: resource.read,
            write: resource.write,
            update: resource.update,
            delete: resource.delete,
        }
    }));

    console.log("Données envoyées :", {
        tagId: this.selectedTagId,
        permissions: permissions
    });

    this.loading = true;
    axios.post('/assign-roles', {
        tagId: this.selectedTagId,
        permissions: permissions
    })
    .then(response => {
        toast.success('Rôles assignés avec succès !');
    })
    .catch(error => {
        if (error.response) {
            console.error('Erreur du serveur :', error.response.data);
            toast.error('Erreur lors de l\'assignation des rôles.');
        } else {
            toast.error('Erreur de connexion.');
        }
    })
    .finally(() => {
        this.loading = false;
    });
},



    hasPermission(resourceName, action) {
        const permissions = JSON.parse(localStorage.getItem('permissions')) || [];
        const resource = permissions.find(p => p.resourceName === resourceName);
        return resource && resource.permissions[action] === true; // Renvoie true si l'action est autorisée
    },

    
      

      fetchUsers() {
          axios.get('/users') // Remplacez par votre endpoint API
          .then(response => {
            this.users = response.data; // Charge les utilisateurs
          })
          .catch(error => {
            console.error('Erreur lors du chargement des utilisateurs:', error);
          });
        },
        

        },
      }
</script>

<style scoped>
    
</style>