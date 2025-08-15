<template>
    


    <!-- Content Wrapper. Contains page content -->
  <div class="content-wrapper">
    <!-- Content Header (Page header) -->
    <div class="content-header">
      <div class="container-fluid">
        <div class="row mb-2">
          <div class="col-sm-6">
            <h1 class="m-0">FicheDeBout</h1>
          </div><!-- /.col -->
          <div class="col-sm-6">
            <ol class="breadcrumb float-sm-right">
              <li class="breadcrumb-item"><a href="#">Home</a></li>
              <li class="breadcrumb-item active">Starter Page</li>
            </ol>
          </div><!-- /.col -->
        </div><!-- /.row -->
      </div><!-- /.container-fluid -->
    </div>
    <!-- /.content-header -->

    <!-- Main content -->
    <div class="content">
      <div class="container-fluid">
        <div class="row">


          <div class="col-lg-6">
           
            <div class="pa-4 text-center">
    <v-btn
      text="Open Dialog 1"
      @click="dialog = true"
    ></v-btn>

    <v-dialog
      v-model="dialog"
      max-width="480"
    >
      <v-card title="Dialog 1">
        <template v-slot:text>
          <v-btn
            class="my-2"
            text="Open Dialog 2"
            @click="dialog2 = true"
          ></v-btn>
        </template>

        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn
            text="Close"
            variant="text"
            @click="dialog = false"
          ></v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog
      v-model="dialog2"
      max-width="240"
    >
      <v-card title="Dialog 2">
        <template v-slot:text>
          <v-btn
            class="my-2"
            text="Open Dialog 3"
            @click="dialog3 = !dialog3"
          ></v-btn>
        </template>

        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn
            text="Close"
            variant="text"
            @click="dialog2 = false"
          ></v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog
      v-model="dialog3"
      width="auto"
    >
      <v-card title="Dialog 3">
        <v-card-actions>
          <v-spacer></v-spacer>

          <v-btn
            text="Close"
            variant="text"
            @click="dialog3 = false"
          ></v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
            
          </div>
          <!-- /.col-md-6 -->
         


        </div>
        <!-- /.row -->
      </div><!-- /.container-fluid -->
    </div>
    <!-- /.content -->
  </div>
  <!-- /.content-wrapper -->





</template>

<script>
import { shallowRef } from 'vue'

  
  
   
   export default {
    name: "FicheDeBout",
    data() {
      return {
          dialog : shallowRef(false),
          dialog2 : shallowRef(false),
          dialog3 : shallowRef(false),
      }
    },
   }
</script>

<style scoped>
    
</style>