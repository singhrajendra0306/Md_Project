<?php

namespace App\Models;

use App\Models\Concerns\LogsActivity;
use App\Support\Permissions;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;

/**
 * A person who can log in to the admin area (/login).
 *
 * Role and permissions are explained in App\Support\Permissions.
 *   phone        10-digit mobile (optional, unique) – can be used to log in
 *                instead of the e-mail. Rule: App\Support\Phone
 *   role         super_admin | admin | user
 *   is_owner     true = the MAIN Super Admin (Raj). Protected: nobody can edit,
 *                downgrade or disable him. Other Super Admins are developers
 *                working under him. NOT mass-assignable on purpose.
 *   permissions  JSON list of permission keys – used only when role = user
 *   active       false = cannot log in (account disabled, nothing deleted)
 *   must_change_password  true = must set own password after next login
 *                         (set when an Admin creates the user or resets the password)
 */
class User extends Authenticatable
{
    use HasFactory, Notifiable, LogsActivity;

    /** Activity log (see Concerns\LogsActivity) */
    protected static string $activitySection = 'Users';
    protected static array $activityTitle = ['email', 'role'];

    public const ROLE_SUPER_ADMIN = 'super_admin';
    public const ROLE_ADMIN       = 'admin';
    public const ROLE_USER        = 'user';

    public const ROLES = [
        self::ROLE_SUPER_ADMIN => 'Super Admin',
        self::ROLE_ADMIN       => 'Admin',
        self::ROLE_USER        => 'User',
    ];

    protected $fillable = [
        'name', 'email', 'phone', 'password', 'role', 'permissions', 'active', 'must_change_password',
    ];

    protected $hidden = [
        'password', 'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'last_login_at'     => 'datetime',
            'password'          => 'hashed',
            'permissions'       => 'array',
            'active'            => 'boolean',
            'must_change_password' => 'boolean',
            'is_owner'             => 'boolean',
        ];
    }

    /* ------------------------------------------------------------------ */
    /*  Role checks                                                        */
    /* ------------------------------------------------------------------ */

    public function isSuperAdmin(): bool
    {
        return $this->role === self::ROLE_SUPER_ADMIN;
    }

    /** The main Super Admin (Raj). See the is_owner note at the top. */
    public function isOwner(): bool
    {
        return $this->isSuperAdmin() && (bool) $this->is_owner;
    }

    public function isAdmin(): bool
    {
        return $this->role === self::ROLE_ADMIN;
    }

    /** Super Admin or Admin. */
    public function isAdminOrAbove(): bool
    {
        return $this->isSuperAdmin() || $this->isAdmin();
    }

    public function roleLabel(): string
    {
        return self::ROLES[$this->role] ?? $this->role;
    }

    /* ------------------------------------------------------------------ */
    /*  Permission checks                                                  */
    /* ------------------------------------------------------------------ */

    /**
     * May this person use a screen / do an action?
     * Super Admin and Admin: always yes. User: only ticked permissions.
     */
    public function hasPermission(string $key): bool
    {
        if (! $this->active) {
            return false;
        }
        if ($this->isAdminOrAbove()) {
            return true;
        }
        if ($key === Permissions::MANAGE_USERS) {
            return false;   // only Admin / Super Admin manage users
        }

        return in_array($key, $this->permissions ?? [], true);
    }

    /** True if the person has at least one of the given permissions. */
    public function hasAnyPermission(array $keys): bool
    {
        foreach ($keys as $key) {
            if ($this->hasPermission($key)) {
                return true;
            }
        }

        return false;
    }

    /** Labels of the permissions this person has, for the Users list. */
    public function permissionLabels(): array
    {
        if ($this->isSuperAdmin()) {
            return ['All sections', 'Manage users', 'Can add Super Admins'];
        }
        if ($this->isAdmin()) {
            return ['All sections', 'Manage users'];
        }

        return array_map([Permissions::class, 'label'], $this->permissions ?? []);
    }

    /* ------------------------------------------------------------------ */
    /*  Who may edit whom                                                  */
    /* ------------------------------------------------------------------ */

    /**
     * Roles this person may give when creating / editing someone.
     *   Super Admin → Super Admin, Admin, User
     *   Admin       → User only (never sees the Super Admin / Admin option)
     *   User        → nothing (cannot open the Users screen at all)
     */
    public function assignableRoles(): array
    {
        if ($this->isSuperAdmin()) {
            return self::ROLES;   // super_admin, admin, user
        }
        if ($this->isAdmin()) {
            return [self::ROLE_USER => 'User'];
        }

        return [];
    }

    /**
     * May this person edit / disable $other?
     *   Nobody         → himself (own details via "My account")
     *   Nobody         → the owner (main Super Admin)
     *   Super Admin    → everybody else, incl. other Super Admins
     *   Admin          → only role "user"
     */
    public function canManageUser(User $other): bool
    {
        if ($other->id === $this->id || $other->isOwner()) {
            return false;
        }
        if ($this->isSuperAdmin()) {
            return true;
        }

        return $this->isAdmin() && $other->role === self::ROLE_USER;
    }
}
