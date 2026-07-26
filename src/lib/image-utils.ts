const WORKER_URL = import.meta.env.PUBLIC_CONTENT_WORKER_URL || 'https://content.hprime.xyz';

/**
 * Generates a safe image URL that bypasses ISP blocking by proxying through the Cloudflare Worker.
 * @param path - The TMDB image path (starting with /) or a full URL
 * @param size - TMDB size string (default: 'w500')
 */
export function getTmdbImage(path: string | null | undefined, size: string = 'w500'): string | null {
    if (!path) return null;

    // If it's already a full URL (e.g. Supabase storage or external), return it
    if (path.startsWith('http')) return path;

    const cleanPath = path.startsWith('/') ? path : `/${path}`;

    // Always use the Cloudflare Worker proxy to bypass ISP blocks securely
    // The worker's handleImageProxy expects paths starting with /image/
    // Example: /image/t/p/w500/abcdef.jpg -> proxies to https://image.tmdb.org/t/p/w500/abcdef.jpg
    return `${WORKER_URL}/image/t/p/${size}${cleanPath}`;
}
