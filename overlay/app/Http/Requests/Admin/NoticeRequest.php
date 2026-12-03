<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

/**
 * Validation for creating / updating a notice (/admin/notices).
 */
class NoticeRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // access is controlled by the admin route middleware
    }

    public function rules(): array
    {
        return [
            'notice_date' => ['required', 'date'],
            'text_en'     => ['required', 'string', 'max:1000'],
            'text_mr'     => ['nullable', 'string', 'max:1000'],
            'text_hi'     => ['nullable', 'string', 'max:1000'],
            'link'        => ['nullable', 'url', 'max:255'],
            'pdf'         => ['nullable', 'file', 'mimes:pdf', 'max:10240'],
            'expires_on'  => ['nullable', 'date', 'after_or_equal:notice_date'],
            'pinned'      => ['nullable', 'boolean'],
        ];
    }

    public function attributes(): array
    {
        return [
            'notice_date' => 'notice date',
            'text_en'     => 'notice text (English)',
            'expires_on'  => 'hide-after date',
        ];
    }
}
