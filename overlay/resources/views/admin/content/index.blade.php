{{--
|--------------------------------------------------------------------------
| Admin: Admission Process / Important Instructions / Documents Required / FAQ
|--------------------------------------------------------------------------
| URL        : /admin/content/{type}   type = process | instruction | document | faq
| Controller : App\Http\Controllers\Admin\PortalContentController
| $config    : PortalContent::TYPES[$type] = [title, permission, hasBody, titleLabel, bodyLabel]
| Text is entered in 3 languages; an empty Marathi / Hindi box shows the English text.
--}}
@extends('layouts.admin')

@php
    use App\Models\PortalContent;
    [$screenTitle, , $hasBody, $titleLabel, $bodyLabel] = $config;
    $long = $type !== 'document';   // documents are short, others may be long
@endphp

@section('title', $screenTitle)

@section('content')
    @if ($type === 'process')
        <nav class="tabs">
            @foreach (PortalContent::PROCESS_GROUPS as $key => $label)
                <a href="{{ route('admin.content.index', ['type' => 'process', 'group' => $key]) }}" @class(['on' => $group === $key])>{{ $label }}</a>
            @endforeach
        </nav>
    @endif

    <section class="card">
        <h1 class="card-title">{{ $editing ? 'Edit' : 'Add' }} – {{ $screenTitle }}@if ($group) – {{ PortalContent::PROCESS_GROUPS[$group] }}@endif</h1>
        <p class="hint">Fill English; Marathi and Hindi are optional (empty = English is shown). Items appear on the website in the order of the "Order" number.</p>

        <form method="POST" action="{{ $editing ? route('admin.content.update', [$type, $editing]) : route('admin.content.store', $type) }}">
            @csrf
            @if ($editing) @method('PUT') @endif
            @if ($type === 'process')
                <input type="hidden" name="process_group" value="{{ $editing?->process_group ?? $group }}">
            @endif

            <div class="form-grid">
                @foreach (['en' => 'English', 'mr' => 'मराठी', 'hi' => 'हिंदी'] as $lang => $langLabel)
                    <div class="col-full lang-block">
                        <label class="label" for="title_{{ $lang }}">{{ $titleLabel }} ({{ $langLabel }}){{ $lang === 'en' ? ' *' : '' }}</label>
                        @if ($long)
                            <textarea id="title_{{ $lang }}" name="title_{{ $lang }}" rows="2" @required($lang === 'en')>{{ old('title_' . $lang, $editing?->{'title_' . $lang}) }}</textarea>
                        @else
                            <input id="title_{{ $lang }}" name="title_{{ $lang }}" @required($lang === 'en') value="{{ old('title_' . $lang, $editing?->{'title_' . $lang}) }}">
                        @endif
                        @if ($hasBody)
                            <label class="label" for="body_{{ $lang }}">{{ $bodyLabel }} ({{ $langLabel }}){{ $lang === 'en' ? ' *' : '' }}</label>
                            <textarea id="body_{{ $lang }}" name="body_{{ $lang }}" rows="3" @required($lang === 'en')>{{ old('body_' . $lang, $editing?->{'body_' . $lang}) }}</textarea>
                        @endif
                    </div>
                @endforeach
                <div>
                    <label class="label" for="sort_order">Order</label>
                    <input type="number" min="0" id="sort_order" name="sort_order" value="{{ old('sort_order', $editing?->sort_order ?? (($items->max('sort_order') ?? 0) + 10)) }}">
                    <p class="hint">Smaller number = shown first</p>
                </div>
                <div class="col-full actions">
                    @if ($editing)<a class="btn btn-muted" href="{{ route('admin.content.index', ['type' => $type, 'group' => $group]) }}">Cancel</a>@endif
                    <button type="submit" class="btn">{{ $editing ? 'Save changes' : 'Add' }}</button>
                </div>
            </div>
        </form>
    </section>

    <section class="card">
        <h2 class="card-title">Shown on the website (in this order)</h2>
        <table class="table">
            <thead><tr><th>Order</th><th>{{ $titleLabel }}</th>@if ($hasBody)<th>{{ $bodyLabel }}</th>@endif<th>Languages</th><th></th></tr></thead>
            <tbody>
                @forelse ($items as $item)
                    <tr @class(['is-hidden' => ! $item->active])>
                        <td>{{ $item->sort_order }}</td>
                        <td>{{ $item->title_en }} @unless ($item->active)<br><small class="muted">Hidden</small>@endunless</td>
                        @if ($hasBody)<td>{{ \Illuminate\Support\Str::limit($item->body_en, 120) }}</td>@endif
                        <td class="nowrap">EN @if ($item->title_mr)· MR @endif @if ($item->title_hi)· HI @endif</td>
                        <td class="nowrap">
                            <a class="btn btn-sm" href="{{ route('admin.content.index', ['type' => $type, 'group' => $group, 'edit' => $item->id]) }}">Edit</a>
                            <form method="POST" action="{{ route('admin.content.toggle', [$type, $item]) }}" class="inline">
                                @csrf @method('PATCH')
                                <button type="submit" class="btn btn-sm btn-muted">{{ $item->active ? 'Hide' : 'Show' }}</button>
                            </form>
                            <form method="POST" action="{{ route('admin.content.destroy', [$type, $item]) }}" class="inline" data-confirm="Delete this item?">
                                @csrf @method('DELETE')
                                <button type="submit" class="btn btn-sm btn-danger">Delete</button>
                            </form>
                        </td>
                    </tr>
                @empty
                    <tr><td colspan="5" class="muted">Nothing added yet – the website shows its built-in text until you add items here.</td></tr>
                @endforelse
            </tbody>
        </table>
    </section>
@endsection
