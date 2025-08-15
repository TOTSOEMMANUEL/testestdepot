<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Role extends Model
{
    use HasFactory;

    protected $table="roles";

    protected $fillable = ['id', 'name', 'guard_name', 'created_at'];

    /* public function permissions()
    {
        return $this->hasMany(Permission::class);
    } */

    public function permissions()
{
    return $this->hasMany(Permission::class); // Un tag peut avoir plusieurs permissions
}

    public function users()
    {
        return $this->hasMany(User::class);
    }
}
