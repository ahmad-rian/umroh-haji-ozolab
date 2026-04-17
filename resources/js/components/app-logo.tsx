import AppLogoIcon from '@/components/app-logo-icon';
import type { SharedData } from '@/types/auth';
import { usePage } from '@inertiajs/react';

export default function AppLogo() {
    const { siteSettings } = usePage<SharedData>().props;

    const name = siteSettings?.company_name?.trim() || 'Haramain Travel';
    const tagline =
        siteSettings?.company_tagline?.trim() || 'Manajemen Umroh & Haji';
    const logoUrl = siteSettings?.company_logo_url ?? null;

    return (
        <>
            {logoUrl ? (
                <div className="flex aspect-square size-8 items-center justify-center overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-black/5 dark:bg-neutral-800">
                    <img
                        src={logoUrl}
                        alt={name}
                        className="size-full object-contain"
                    />
                </div>
            ) : (
                <div className="flex aspect-square size-8 items-center justify-center rounded-md bg-gradient-to-br from-primary-500 to-secondary-500 text-white shadow-sm">
                    <AppLogoIcon className="size-5" />
                </div>
            )}
            <div className="ml-1 grid flex-1 text-left text-sm">
                <span className="mb-0.5 truncate leading-tight font-semibold">
                    {name}
                </span>
                <span className="truncate text-[0.7rem] leading-tight opacity-70">
                    {tagline}
                </span>
            </div>
        </>
    );
}
