import { Form, Head } from '@inertiajs/react';
import { RotateCw } from 'lucide-react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    const [captchaKey, setCaptchaKey] = useState(() => Date.now());

    const refreshCaptcha = () => setCaptchaKey(Date.now());

    return (
        <>
            <Head title="Masuk" />

            <Form
                {...store.form()}
                resetOnSuccess={['password', 'captcha']}
                onSuccess={refreshCaptcha}
                onError={refreshCaptcha}
                className="flex flex-col gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-4">
                            <div className="grid gap-2">
                                <Label htmlFor="email">Email</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="email"
                                    placeholder="nama@travel.co.id"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-2">
                                <div className="flex items-center">
                                    <Label htmlFor="password">Kata Sandi</Label>
                                    {canResetPassword && (
                                        <TextLink
                                            href={request()}
                                            className="ml-auto text-sm"
                                            tabIndex={5}
                                        >
                                            Lupa kata sandi?
                                        </TextLink>
                                    )}
                                </div>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    placeholder="••••••••"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="captcha">
                                    Kode Verifikasi
                                </Label>
                                <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
                                    <div className="relative flex h-[60px] items-center justify-center overflow-hidden rounded-md border border-border bg-primary-950 sm:w-[180px]">
                                        <img
                                            key={captchaKey}
                                            src={`/captcha/image?t=${captchaKey}`}
                                            alt="Kode CAPTCHA"
                                            className="h-full w-full object-cover"
                                        />
                                        <button
                                            type="button"
                                            onClick={refreshCaptcha}
                                            aria-label="Muat ulang CAPTCHA"
                                            className="absolute top-1 right-1 rounded-md bg-black/40 p-1 text-white/90 transition hover:bg-black/60 hover:text-white"
                                        >
                                            <RotateCw className="size-3.5" />
                                        </button>
                                    </div>
                                    <Input
                                        id="captcha"
                                        type="text"
                                        name="captcha"
                                        required
                                        tabIndex={3}
                                        autoComplete="off"
                                        autoCapitalize="characters"
                                        spellCheck={false}
                                        placeholder="Ketik kode di samping"
                                        className="font-mono tracking-widest uppercase sm:flex-1"
                                    />
                                </div>
                                <InputError message={errors.captcha} />
                            </div>

                            <div className="flex items-center space-x-3">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    tabIndex={4}
                                />
                                <Label htmlFor="remember">Ingat saya</Label>
                            </div>

                            <Button
                                type="submit"
                                className="mt-2 w-full bg-primary-600 hover:bg-primary-700"
                                tabIndex={5}
                                disabled={processing}
                                data-test="login-button"
                            >
                                {processing && <Spinner />}
                                Masuk
                            </Button>
                        </div>
                    </>
                )}
            </Form>

            {status && (
                <div className="mt-4 text-center text-sm font-medium text-primary-600">
                    {status}
                </div>
            )}
        </>
    );
}

Login.layout = {
    title: 'Masuk ke Akun Anda',
    description: 'Masukkan email dan kata sandi untuk melanjutkan',
};
