<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;

use App\Http\Middleware\AdminCheck;

use App\Http\Controllers\AdminController;
use App\Http\Controllers\UserController;




// Route pour la connexion (non protégée par authentification)
Route::post('/login', [AdminController::class, 'login']);
//Route::get('/{any?}', [AdminController::class, 'index'])->where('any', '.*');

Route::post('/resetPassword', [AdminController::class, 'ResetPassword']);
Route::get('/', [AdminController::class, 'index']);





// Protéger les routes des tags et des utilisateurs
Route::middleware(['auth:sanctum'])->group(function () {

    Route::post('/resetPass', [AdminController::class, 'resetPass']);

    // Route pour la déconnexion
    Route::post('/logout', [AdminController::class, 'logout']);

    // Route pour récupérer les informations de l'utilisateur authentifié
    Route::get('/user', [AdminController::class, 'user']);
    /* Route::apiResource('tags', AdminController::class); */

    // Route pour récupérer tous les tags
    Route::get('/rolesfech', [AdminController::class, 'getRoles']); // fetchTags

    // Route pour créer un nouveau tag
    //Route::post('/rolesAdd', [AdminController::class, 'store']); // saveTag
    // Route pour mettre à jour un tag existant
    //Route::put('/roles/{role}', [AdminController::class, 'update']); // editTag
Route::get('/permissions', [AdminController::class, 'getPermissions']);
Route::post('/rolesAdd', [AdminController::class, 'store']);
Route::put('/roles/{id}', [AdminController::class, 'update']);






    // Route pour supprimer un tag
    Route::delete('/roles/{role}', [AdminController::class, 'destroy']); // deleteTag

    /* Route::post('/assign-roles', [AdminController::class, 'assignRoles']); */

/* Route::middleware(['auth:sanctum'])->group(function () { */
    /* Route::apiResource('users', UserController::class); */
    // Route pour récupérer tous les utilisateurs
    Route::get('/users', [AdminController::class, 'indexfetchUsers']); // fetchUsers
    // Route pour créer un nouvel utilisateur
    Route::post('/users', [AdminController::class, 'storeUser']); // saveUser

    // Route pour mettre à jour un utilisateur existant
    Route::put('/users/{user}', [AdminController::class, 'updateUser']); // editUser

    // Route pour supprimer un utilisateur
    Route::delete('/users/{user}', [AdminController::class, 'destroyUser']); // deleteUser

    
    Route::get('/permissions', [AdminController::class, 'getPermissions']);
    /* temporel */Route::get('/tags/{id}/permissions', [AdminController::class, 'getPermissionsForTag']);// fetchPermissions
});
