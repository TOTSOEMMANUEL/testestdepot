<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class CheckPermissions
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next, $permission): Response
     {
        $user = $request->user();
    
    // Vérifiez si le tag de l'utilisateur a la permission requise
    if (!$user->tag->permissions()->where('resource_name', $permission)->exists()) {
        return response()->json(['message' => 'Unauthorized'], 403);
    }

    return $next($request);
    }
    
}
