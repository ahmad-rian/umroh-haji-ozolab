export const CURRENCY_CODE = 'IDR';
export const CURRENCY_LOCALE = 'id-ID';

export function formatRupiah(amount: number): string {
    return new Intl.NumberFormat(CURRENCY_LOCALE, {
        style: 'currency',
        currency: CURRENCY_CODE,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
}

export function formatRupiahCompact(amount: number): string {
    if (amount >= 1_000_000_000) {
        return `Rp ${(amount / 1_000_000_000).toFixed(1).replace('.0', '')}M`;
    }

    if (amount >= 1_000_000) {
        return `Rp ${(amount / 1_000_000).toFixed(1).replace('.0', '')}jt`;
    }

    if (amount >= 1_000) {
        return `Rp ${(amount / 1_000).toFixed(0)}rb`;
    }

    return `Rp ${amount}`;
}

export function formatNumber(num: number): string {
    return new Intl.NumberFormat(CURRENCY_LOCALE).format(num);
}

export function parseRupiah(value: string): number {
    return Number(value.replace(/[^0-9,-]/g, '').replace(',', '.')) || 0;
}
