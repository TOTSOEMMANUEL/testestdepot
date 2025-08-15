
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
            <v-icon v-tooltip:top="'Add Roles'" @click="showTagForm" size="25" color="white" icon="mdi-plus-box"></v-icon>

            <v-icon v-tooltip:top="'Export Excel'" @click="exportToExcel" size="25" color="white" icon="mdi-microsoft-excel"></v-icon>

            <v-icon v-tooltip:top="'Imprimer ou Export_Pdf'" @click="printTable" size="25" color="white" icon="mdi-printer-wireless"></v-icon>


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
                                <v-list-item @click="toggleColumnVisibility('tagName')">
                                      <v-list-item-title>Role Name</v-list-item-title>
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
          <strong>Nombre d'éléments trouvés : {{ filteredTags.length }}</strong>
      </div>
        <v-table ref="dataTable" height="499" fixed-header>
  <thead>
    <tr>
      <th v-if="columnVisibility.id.isVisible" class="text-left bg-primary"><h4 class="text-white">ID</h4></th>
      <th v-if="columnVisibility.tagName.isVisible" class="text-center bg-primary"><h4 class="text-white">Role Name</h4></th>
      <th v-if="columnVisibility.created_at.isVisible" class="text-right bg-primary"><h4 class="text-white">created_at</h4></th>
      <th v-if="columnVisibility.actions.isVisible" class="text-right bg-primary"><h4 class="text-white">Actions</h4></th>
    </tr>
  </thead>
  <tbody>
    <tr v-if="filteredTags.length === 0 && loadingComplete">
                  <td :colspan="Object.keys(columnVisibility).filter(key => columnVisibility[key].isVisible).length" class="text-center">
                    <h3>Aucun role trouvé.</h3>
                  </td>
                </tr>
    <tr v-for="tag in filteredTags" :key="tag.id" style="height: 20px;">
      <td v-if="columnVisibility.id.isVisible" class="text-left">{{ tag.id }}</td>
      <td v-if="columnVisibility.tagName.isVisible" class="text-center">{{ tag.tagName }}</td>
      <td v-if="columnVisibility.created_at.isVisible" class="text-right">{{ new Date(tag.created_at).toLocaleDateString() }}</td> <!-- Formatage de la date -->
      <td v-if="columnVisibility.actions.isVisible" class="text-right">
        <v-icon size="25" color="primary" icon="mdi-pencil" @click="editTag(tag)"></v-icon> 
        <v-icon size="25" color="error" icon="mdi-delete-alert" @click="confirmDelete(tag.id, tag.name)"></v-icon>
      </td>
    </tr>
  </tbody>
        </v-table>

      </div>
      <v-progress-circular v-if="loading" indeterminate color="primary"></v-progress-circular>
      </v-card-text>
      
    </v-card>
  
    <v-dialog v-model="showDialog" max-width="500px" persistent ref="tagDialog">
  <v-card>
    <v-card-title>{{ dialogTitle }}</v-card-title>
    <v-card-text>
      <v-text-field
        v-model="tagName"
        label="Tag Name"
        variant="outlined"
        required
        :error-messages="errorMessages"
        @input="debouncedValidateTagName"
      ></v-text-field>
    </v-card-text>
    <v-card-actions>
      <v-btn
        color="primary"
        @click="saveTag"
        :disabled="isSaving"
      >Save</v-btn>
      <v-btn color="error" @click="closeDialog">Cancel</v-btn>
    </v-card-actions>
  </v-card>
</v-dialog>
  
    <v-dialog v-model="confirmDialog" max-width="400" persistent ref="confirmDialog">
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
    </v-dialog>

    <v-dialog v-model="alertDialogVisible" max-width="400" persistent>
      <v-card>
        <v-card-title>Attention</v-card-title>
        <v-card-text>{{ alertMessage }}</v-card-text>
        <v-card-actions>
          <v-btn @click="alertDialogVisible = false">Fermer</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

          </div>
      </div>
    </div>
</template>

<script>
      import { ref } from 'vue';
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
        name: "Tags",
      
        data() {
        return {
          users: [], // Liste des utilisateurs
          tags: [],
          showDialog: false,
          confirmDialog: false,
          dialogTitle: '',
          tagName: '',
          editingTag: null,
          loadingComplete: false, // Ajoutez cette variable
          errorMessages: [],
          loading: false,
          searchName: '',
          tagToDelete: null,

          isSaving: false, // Propriété pour contrôler l'état du bouton

          tagToDeleteName: '', // Ajoutez cette propriété

          startDate: '',
          endDate: '',

          columnVisibility: {
          id: {
            label: 'ID',
            isVisible: true,
          },
          tagName: {
            label: 'Tag Name',
            isVisible: true,
          },
          created_at: {
            label: 'Date',
            isVisible: true,
          },
          actions: {
            label: 'Actions',
            isVisible: true,
          },
        },

          alertDialogVisible: false,
          alertMessage: '',

          isEditing: false, // Indique si nous sommes en mode édition
          selectedTagId: null, // ID du tag actuellement sélectionné

        };
        },
        computed: {
          filteredTags() {
          return this.tags.filter(tag => {
            const tagDate = new Date(tag.created_at); // Champ de date de création
            const start = new Date(this.startDate);
            const end = new Date(this.endDate);

            const isWithinRange = 
              (!this.startDate || tagDate >= start) && 
              (!this.endDate || tagDate <= end);
            
            return (
              tag.tagName.toLowerCase().includes(this.searchName.toLowerCase()) && 
              isWithinRange
            );
          });
        },
        },
        created() {
          this.fetchTags()
        .then(() => {
        //this.loadColumnVisibility: il sagit de la fonction 
        this.checkDialogState(); // Vérifie l'état du dialogue au chargement
        this.checkConfirmDialogState(); // Vérifie l'état du dialogue de confirmation
        this.loadConfirmDialogState(); //(afficher nom a la supression)
        });
        this.fetchUsers(); // Charge les utilisateurs
      this.debouncedValidateTagName = debounce(this.validateTagName, 300);
        },
        methods: {
          fetchTags() {
      this.loading = true;
      return axios.get('/tagsfech')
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
      },

      toggleColumnVisibility(column) {
        this.columnVisibility[column].isVisible = !this.columnVisibility[column].isVisible;
      },

      checkDialogState() {
      const dialogState = localStorage.getItem('dialogOpen');
      if (dialogState) {
        this.showDialog = true;
        this.tagName = localStorage.getItem('tagName') || '';
        this.dialogTitle = localStorage.getItem('dialogTitle') || 'Add Tag';
        const tagId = localStorage.getItem('tagId');
        console.log('Retrieved tag ID:', tagId);
        
        if (tagId) {
        this.editingTag = this.tags.find(tag => tag.id == tagId);
        console.log('Editing Tag:', this.editingTag);
        }
      }
      },
      checkConfirmDialogState() {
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
      },
      showTagForm() {
        this.dialogTitle = 'Add Tag';
        this.tagName = '';
        this.editingTag = null;
        this.errorMessages = [];
        this.showDialog = true;
        localStorage.setItem('dialogOpen', 'true'); // Enregistre l'état
        localStorage.removeItem('tagName'); // Supprime les anciennes données
        localStorage.removeItem('dialogTitle');
      },
      editTag(tag) {
        
        this.dialogTitle = 'Edit Tag';

        this.isEditing = true; // Passer en mode édition
        this.selectedTagId = tag.id; // Stocker l'ID du tag sélectionné

        this.tagName = tag.tagName; // Définit le nom du tag à modifier
        this.editingTag = tag; // Définit l'objet du tag en cours d'édition
        this.errorMessages = [];
        this.showDialog = true; // Ouvre le dialogue
      
        // Enregistrer l'état dans localStorage
        localStorage.setItem('dialogOpen', 'false'); // Enregistre l'état
        localStorage.setItem('tagName', tag.tagName); // Enregistre le nom du tag
        localStorage.setItem('dialogTitle', this.dialogTitle); // Enregistre le titre
        localStorage.setItem('tagId', tag.id); // Enregistre l'ID du tag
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

        confirmDelete(tagId, tagName) {
          
          const tag = this.tags.find(t => t.id === tagId); //(afficher nom a la supression)
          if (tag) { //(afficher nom a la supression)

            // Vérifiez si le tag est associé à un utilisateur
            if (this.isTagAssigned(tagId)) {
              // Si le tag est associé, affichez un message d'alerte
              this.showAlert(`Suppression impossible car le role "${tag.tagName}" appartient à un utilisateur`);
            } else {
              // Sinon, préparez le dialogue de confirmation
              this.tagToDelete = tagId;
              this.tagToDeleteName = tag.tagName; // Stockez le nom du tag à supprimer(afficher nom a la supression)
              this.confirmDialog = true;
              
              localStorage.setItem('confirmDialogOpen', 'true');
              localStorage.setItem('tagToDelete', tagId);
              localStorage.setItem('tagToDeleteName', tag.tagName);
            }
          }
        },

        isTagAssigned(tagId) {
          // Remplacez cette logique par celle qui vérifie si le tag est associé à un utilisateur
          return this.users.some(user => user.tag_id === tagId);
        },

        showAlert(message) {
          this.alertMessage = message;
          this.alertDialogVisible = true; // Affiche le dialogue d'alerte
        },

        deleteTagConfirmed() {
          axios.delete(`/tags/${this.tagToDelete}`)
          .then(() => {
            // Mettez à jour l'état local immédiatement
            this.tags = this.tags.filter(tag => tag.id !== this.tagToDelete);
            notify('Delete Success');

            // À ce moment, vous pouvez décider de retirer ou non les éléments de localStorage
            localStorage.removeItem('confirmDialogOpen'); // Supprime l'état
            /*this.tagToDelete = null;*/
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
        },
        validateTagName() {
      this.errorMessages = [];
      
      // Vérifier si le champ est vide
      if (!this.tagName.trim()) {
        this.errorMessages.push('Le champ ne peut pas être vide.');
      }
      
      // Vérifier la longueur du tag
      if (this.tagName.length > 20) {
        this.errorMessages.push('Le nom du tag ne peut pas dépasser 20 caractères.');
      }
      
      // Supprimer les espaces en début et en fin et vérifier l'unicité
      const trimmedTagName = this.tagName.trim();
      /* const isDuplicate = this.tags.some(tag => tag.tagName.trim().toLowerCase() === trimmedTagName.toLowerCase()); */
      const isDuplicate = this.isDuplicateTagName(trimmedTagName);
      
      if (isDuplicate) {
        this.errorMessages.push('Le nom du tag doit être unique.');
      }
    },
      isDuplicateTagName(trimmedTagName) {
        if (this.isEditing) {
          return this.tags.some(tag => tag.tagName.trim().toLowerCase() === trimmedTagName.toLowerCase() && tag.id !== this.selectedTagId);
        }
        return this.tags.some(tag => tag.tagName.trim().toLowerCase() === trimmedTagName.toLowerCase());
      },
        /* handleEnter() {
          this.validateTagName();
          if (this.errorMessages.length === 0) {
          this.saveTag();
          }
        }, */
        saveTag() {
    this.validateTagName();
    if (this.errorMessages.length > 0) {
      return;
    }

    const data = { tagName: this.tagName };
    
    this.isSaving = true; // Désactiver le bouton
    if (this.editingTag) {
      axios.put(`/tags/${this.editingTag.id}`, data)
        .then(response => {
          const index = this.tags.findIndex(tag => tag.id === this.editingTag.id);
          if (index !== -1) {
            this.tags[index] = response.data; 
          }
          notify('Update Success');
        })
        .catch(error => {
          console.error('Error updating tag:', error);
        })
        .finally(() => {
          this.isSaving = false; // Réactiver le bouton
          this.closeDialog();
        });
    } else {
      axios.post('/tagsAdd', data)
        .then(response => {
          this.tags.push(response.data); 
          notify('Created Success');
        })
        .catch(error => {
          console.error('Error creating tag:', error);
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
        localStorage.removeItem('tagName'); // Supprime les données
        localStorage.removeItem('dialogTitle');
        localStorage.removeItem('tagId'); // Supprime l'ID du tag
      },
      closeConfirmDialog() {
        this.confirmDialog = false;
        this.tagToDeleteName = ''; // Réinitialisez le nom(afficher nom a la supression)
        localStorage.removeItem('confirmDialogOpen'); // Supprime l'état
        localStorage.removeItem('tagToDelete'); // Supprime l'ID du tag
        localStorage.removeItem('tagToDeleteName');// Réinitialisez le nom(afficher nom a la supression)
      },
      loadConfirmDialogState() {//(afficher nom a la supression)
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
      },
      
      // Nouveaux Méthodes pour l'Exportation et l'Impression
      exportToExcel() {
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

        },
      }
</script>

<style scoped>
    
</style>