<?php

namespace App\Http\Controllers;

use App\Services\PortalDataService;
use Illuminate\View\View;

/**
 * Public admission portal home page.
 */
class PortalController extends Controller
{
    public function __construct(private readonly PortalDataService $portalData)
    {
    }

    /** GET / */
    public function index(): View
    {
        return view('portal.home', [
            'portal' => $this->portalData->build(),
        ]);
    }
}
