export const APP_TIMEZONE = 'Asia/Jakarta';
export const APP_LOCALE = 'id-ID';

export function formatDate(
    date: string | Date,
    options?: Intl.DateTimeFormatOptions,
): string {
    const d = typeof date === 'string' ? new Date(date) : date;

    return d.toLocaleDateString(APP_LOCALE, {
        timeZone: APP_TIMEZONE,
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        ...options,
    });
}

export function formatDateTime(date: string | Date): string {
    const d = typeof date === 'string' ? new Date(date) : date;

    return (
        d.toLocaleString(APP_LOCALE, {
            timeZone: APP_TIMEZONE,
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        }) + ' WIB'
    );
}

export function formatDateShort(date: string | Date): string {
    const d = typeof date === 'string' ? new Date(date) : date;

    return d.toLocaleDateString(APP_LOCALE, {
        timeZone: APP_TIMEZONE,
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

export function formatRelative(date: string | Date): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) {
        return 'baru saja';
    }

    if (diffMins < 60) {
        return `${diffMins} menit lalu`;
    }

    if (diffHours < 24) {
        return `${diffHours} jam lalu`;
    }

    if (diffDays < 7) {
        return `${diffDays} hari lalu`;
    }

    if (diffDays < 30) {
        return `${Math.floor(diffDays / 7)} minggu lalu`;
    }

    return formatDateShort(d);
}
