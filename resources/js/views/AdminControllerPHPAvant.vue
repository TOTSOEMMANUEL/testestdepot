<?php



namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator; 
use Illuminate\Support\Facades\Hash;

USE Spatie\Permission\Models\Role;
USE Spatie\Permission\Models\Permission;

use Illuminate\Support\Facades\Auth;
/* use App\Models\Role; */


class AdminController extends Controller
{

    /* public function index(Request $request)
    {

        // first check if you are loggedin and admin user ...
        //return Auth::check();

        if (!Auth::check() && $request->path() != 'Login') {
            return redirect('/Login');
        }

        if (!Auth::check() && $request->path() == 'Login') {

            return view('welcome');
        }
        // you are already logged in... so check for if you are an admin user..
        $user = Auth::user();
        if ($user->userType == 'User') {
            return redirect('/Login');
        }
        if ($request->path() == 'Login') {
            return redirect('/');
        }

        return $this->checkForPermission($user, $request);
    } */

    /* public function checkForPermission($user, $request)
    {
        $permission = json_decode($user->tag->permission);
        $hasPermission = false;
        if (!$permission) {
            return view('welcome');
        }

        foreach ($permission as $p) {
            if ($p->name == $request->path()) {
                if ($p->read) {
                    $hasPermission = true;
                }
            }
        }
        if ($hasPermission) {
            return view('welcome');
        }

        return view('welcome');
        return view('notfound');
    } */

    public function getRoles()
    {
        /* $tags = Tag::all();
        return response()->json(['tags' => $tags]); */
        $roles = Role::all();
        return response()->json($roles);
    }
    

    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        $role = Role::create($validatedData);
        return response()->json($role, 201);
    }

    public function update(Request $request, $id)
    {
        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        $role = Role::findOrFail($id);
        $role->update($validatedData);
        return response()->json($role);
    }

    public function destroy($id)
    {
        $role = Role::findOrFail($id);
        $role->delete();
        return response()->json(null, 204);
    }

    /* public function assignRoles(Request $request)
    {
        // Validation des données
        $validator = Validator::make($request->all(), [
            'tagId' => 'required|exists:tags,id',
            'permissions' => 'required|array',
            'permissions.*.resourceName' => 'required|string',
            'permissions.*.permissions' => 'required|array',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        // Récupération du tag
        $tagId = $request->tagId;
        $permissions = $request->permissions;

        // Traitement des permissions
        foreach ($permissions as $permission) {
            $resource = $permission['resourceName'];
            $permissionData = $permission['permissions'];

            // Mettez à jour les permissions pour ce tag (rôle)
            $tag = Tag::find($tagId);
            if ($tag) {
                $tag->updatePermissions($resource, $permissionData);
            }
        }

        return response()->json(['message' => 'Permissions assignées avec succès !'], 200);
    } */

   /*  public function getPermissionsForTag($tagId)
{
    $tag = Tag::with('permissions')->find($tagId);

    if (!$tag) {
        return response()->json(['message' => 'Tag non trouvé.'], 404);
    }

    return response()->json($tag->permissions, 200);
} */



/* module UserController */
 public function login(Request $request){
        $credentials=$request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        if(!$token=auth()->attempt($credentials)){
            return response()->json([
                'status'=> 401,
                'message' => 'Unauthorized'
            ]);
        }
        $user = auth()->user();

        // Vérifier le statut du compte
        if ($user->active == 0) {
            // Le compte est désactivé
            return response()->json([
                'status' => 403,
                'message' => 'Votre compte est désactivé. Veuillez contacter l\'administrateur.'
            ]);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'status' => 200,
            'access_token' => $token,
            'token_type' => 'Bearer',
        ]);
    }

    public function ResetPassword(Request $request){
         $validator = Validator::make($request->all(), [
            'email' => 'required|email',
         ]);

         if($validator->fails()){
            return response()->json([
                'message' => 'Invalid email format',
            ]);
         }
        $user = User::where('email', $request->email)->first();

        if(!$user){
            return response()->json([
                'message' => 'we cant find a user with that e-mail address.',
            ]);
        }
        $token = $user->createToken('auth_token')->plainTextToken;

        $to_email = $request->email;  
        $subject = 'Reset Password Notification';
        $from_email = 'app@gmail.com';
        $name = $user->name;
        
        $data = array('name'=>$name, 'token'=>$token);
        Mail::send('emails.mail',$data, function($message) use ($to_email, $subject, $from_email){
            $message->to($to_email)->subject($subject);
            $message->from($from_email);
        });

        return response()->json([
            'status' => 200,
            'message' => 'Accepter la réinitialisation votre mot de passe !'
        ]);
    }

    public function resetPass(Request $request){
        $id = $request->user()->id;
        $user = User::find($id)->update([
            'password' => bcrypt($request->password)
        ]);
        

        return response()->json([
            'status' => 200,
            'message' => 'password change success'
        ]);
    }

    /* function user, pour recuperer les infos de l'user connecter */
    public function user(Request $request){
        $user = $request->user();
        return response()->json([
            'status' => 200,
            'user' => $user
        ]);
    }

    public function indexfetchUsers()
    {
        $users = User::with('role')->orderBy('id', 'DESC')->get();
        return response()->json($users);
    }

    public function storeUser(Request $request)
    {
        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'required|string|max:15',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:8', // "confirmed" attend "password_confirmation"
            'active' => 'boolean',
            'role_id' => 'required|exists:roles,id',
        ]);

        
            $user = new User();
            $user->name = $validatedData['name'];
            $user->phone = $validatedData['phone'];
            $user->email = $validatedData['email'];
            $user->password = bcrypt($validatedData['password']);
            $user->active = $validatedData['active'] ?? true;
            $user->role_id = $validatedData['role_id'];

            $user->save();

            // Créer le token d'accès après la sauvegarde
            $token = $user->createToken('auth_token')->plainTextToken;

            return response()->json([
                'status' => 200,
                'access_token' => $token,
                'token_type' => 'Bearer',
                'user' => $user, // Inclure les détails de l'utilisateur si nécessaire
            ], 201);
    }

    public function updateUser(Request $request, $id)
    {
        $user = User::findOrFail($id);
        
        $validatedData = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'required|string|max:15',
            'email' => 'required|email:users,email',
            'password' => 'required|string|min:8',
            'active' => 'boolean',
            'role_id' => 'required|exists:roles,id',
        ]);

        /* $user = User::findOrFail($id);
        $user->update($validatedData);
        return response()->json($user); */

        // Mise à jour des champs
        $user->name = $request->name;
        $user->phone = $request->phone;
        $user->email = $request->email;
        if ($request->password) {
            $user->password = Hash::make($request->password); // Hashage du mot de passe
        }
        $user->active = $request->active;
        $user->role_id = $request->role_id;

        $user->save(); // Enregistrer les modifications

        return response()->json($user, 200); // Retourne l'utilisateur mis à jour
    }

    public function destroyUser($id)
    {
        $user = User::findOrFail($id);
        $user->delete();
        return response()->json(null, 204);
    }

    public function getUsers()
    {
        $users = User::with('role')->get();
        return response()->json($users);
    }


}
 