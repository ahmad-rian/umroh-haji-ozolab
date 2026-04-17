export type User = {
    id: number;
    name: string;
    email: string;
    avatar?: string;
    email_verified_at: string | null;
    two_factor_enabled?: boolean;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type Auth = {
    user: User | null;
    roles: string[];
    permissions: string[];
};

export type SiteSettings = {
    company_name: string | null;
    company_tagline: string | null;
    company_address: string | null;
    company_phone: string | null;
    company_email: string | null;
    company_logo_url: string | null;
    company_favicon_url: string | null;
    wa_admin_number: string | null;
    bank_name: string | null;
    bank_account_number: string | null;
    bank_account_name: string | null;
};

export type SharedData = {
    name: string;
    auth: Auth;
    sidebarOpen: boolean;
    siteSettings: SiteSettings;
    [key: string]: unknown;
};

export type TwoFactorSetupData = {
    svg: string;
    url: string;
};

export type TwoFactorSecretKey = {
    secretKey: string;
};
