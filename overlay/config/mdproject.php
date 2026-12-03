<?php

// Settings for this installation (read from .env, safe with config:cache)
return [
    'noindex' => filter_var(env('SITE_NOINDEX', false), FILTER_VALIDATE_BOOLEAN),
    'admin' => [
        'name'     => env('ADMIN_NAME', 'Admin'),
        'email'    => env('ADMIN_EMAIL'),
        'password' => env('ADMIN_PASSWORD'),
    ],
];
