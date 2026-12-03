<?php

namespace App\Http\Requests\Admin;

use App\Models\AcademicEvent;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

/**
 * Validation for an admission announcement or academic event (/admin/events).
 */
class AcademicEventRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // access is controlled by the admin route middleware
    }

    public function rules(): array
    {
        return [
            'category'      => ['required', Rule::in([AcademicEvent::CATEGORY_ADMISSION, AcademicEvent::CATEGORY_EVENT])],
            'text_en'       => ['required', 'string', 'max:255'],
            'text_mr'       => ['nullable', 'string', 'max:255'],
            'text_hi'       => ['nullable', 'string', 'max:255'],
            'level'         => ['required', Rule::in(array_keys(AcademicEvent::LEVELS))],
            'process_group' => ['nullable', Rule::in(array_keys(AcademicEvent::PROCESS_GROUPS))],
            'from_date'     => ['required', 'date'],
            'to_date'       => ['nullable', 'date', 'after_or_equal:from_date'],
            'notice_date'   => ['nullable', 'date'],
            'link'          => ['nullable', 'string', 'max:255'],
            'pdf'           => ['nullable', 'file', 'mimes:pdf', 'max:10240'],
        ];
    }

    /** An admission announcement must be shown somewhere. */
    public function after(): array
    {
        return [
            function (Validator $validator) {
                $isAdmission = $this->input('category') === AcademicEvent::CATEGORY_ADMISSION;
                $placed = $this->boolean('show_online') || $this->boolean('show_notice') || $this->boolean('show_dates');

                if ($isAdmission && ! $placed) {
                    $validator->errors()->add('show', 'Tick at least one place: Online Admission, Notice Board or Important Dates.');
                }
            },
        ];
    }

    public function attributes(): array
    {
        return [
            'text_en'   => 'text (English)',
            'from_date' => 'start date',
            'to_date'   => 'end date',
        ];
    }
}
