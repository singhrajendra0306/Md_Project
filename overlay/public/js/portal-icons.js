/**
 * ---------------------------------------------------------------------------
 *  Admission Portal – Icon set
 * ---------------------------------------------------------------------------
 *  Small inline SVG icons used across the home page (phone, calendar, lock …).
 *  Each entry is only the inner SVG markup; PortalIcons.svg() wraps it in a
 *  24×24 <svg> element that inherits the current text colour.
 *
 *  Usage:  PortalIcons.svg('phone')        → default 16px icon
 *          PortalIcons.svg('arrow', 18)    → 18px icon
 * ---------------------------------------------------------------------------
 */
window.PortalIcons = (function () {
    'use strict';

    const paths = {
        edit:   '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
        user:   '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
        card:   '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
        help:   '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
        cal:    '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
        bell:   '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
        phone:  '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/>',
        chat:   '<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.6A8.5 8.5 0 1 1 21 11.5Z"/>',
        check:  '<path d="M20 6 9 17l-5-5"/>',
        arrow:  '<path d="M5 12h14M13 6l6 6-6 6"/>',
        lock:   '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
        search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
        info:   '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
        file:   '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>',
        pin:    '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
        mail:   '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
        clock:  '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'
    };

    /**
     * Returns the SVG markup for an icon.
     * @param {string} name  Key from the `paths` table above.
     * @param {number} [size] Optional pixel size (defaults to the CSS size of svg.i).
     */
    function svg(name, size) {
        const style = size ? ` style="width:${size}px;height:${size}px"` : '';
        return `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${style}>${paths[name] || ''}</svg>`;
    }

    return { svg };
})();
