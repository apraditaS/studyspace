import { Form, Head } from '@inertiajs/react';
import { ArrowRight, CircleCheck } from 'lucide-react';
import InputError from '@/components/input-error';
import PasskeyVerify from '@/components/passkey-verify';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
};

export default function Login({ status, canResetPassword }: Props) {
    return (
        <>
            <Head title="Log in" />

            <div className="flex flex-col gap-6">
                {status && (
                    <div
                        role="status"
                        className="flex items-start gap-3 rounded-input border border-green-200 bg-green-50 p-4 text-sm text-success dark:border-green-900 dark:bg-green-950 dark:text-green-300"
                    >
                        <CircleCheck
                            className="size-5 shrink-0"
                            aria-hidden="true"
                        />
                        <p>{status}</p>
                    </div>
                )}

                <PasskeyVerify />

                <Form
                    {...store.form()}
                    resetOnSuccess={['password']}
                    className="flex flex-col gap-6"
                >
                    {({ processing, errors }) => (
                        <>
                            <div className="grid gap-5">
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email address</Label>

                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        required
                                        autoFocus
                                        autoComplete="email"
                                        placeholder="you@example.com"
                                        aria-invalid={Boolean(errors.email)}
                                        aria-describedby={
                                            errors.email
                                                ? 'email-error'
                                                : undefined
                                        }
                                    />

                                    <InputError
                                        id="email-error"
                                        message={errors.email}
                                    />
                                </div>

                                <div className="grid gap-2">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <Label htmlFor="password">
                                            Password
                                        </Label>

                                        {canResetPassword && (
                                            <TextLink
                                                href={request()}
                                                className="text-sm font-medium"
                                            >
                                                Forgot password?
                                            </TextLink>
                                        )}
                                    </div>

                                    <PasswordInput
                                        id="password"
                                        name="password"
                                        required
                                        autoComplete="current-password"
                                        placeholder="Enter your password"
                                        aria-invalid={Boolean(errors.password)}
                                        aria-describedby={
                                            errors.password
                                                ? 'password-error'
                                                : undefined
                                        }
                                    />

                                    <InputError
                                        id="password-error"
                                        message={errors.password}
                                    />
                                </div>

                                <div className="flex items-center gap-3">
                                    <Checkbox id="remember" name="remember" />

                                    <Label
                                        htmlFor="remember"
                                        className="cursor-pointer"
                                    >
                                        Remember me
                                    </Label>
                                </div>

                                <Button
                                    type="submit"
                                    size="lg"
                                    className="mt-2 w-full"
                                    disabled={processing}
                                    aria-busy={processing}
                                    data-test="login-button"
                                >
                                    {processing ? (
                                        <>
                                            <Spinner />
                                            Logging in...
                                        </>
                                    ) : (
                                        <>
                                            Log in
                                            <ArrowRight
                                                className="size-4"
                                                aria-hidden="true"
                                            />
                                        </>
                                    )}
                                </Button>
                            </div>

                            <p className="text-center text-sm text-muted-foreground">
                                Don't have an account?{' '}
                                <TextLink
                                    href={register()}
                                    className="font-semibold"
                                >
                                    Sign up
                                </TextLink>
                            </p>
                        </>
                    )}
                </Form>
            </div>
        </>
    );
}

Login.layout = {
    title: 'Welcome back.',
    description: 'Log in to continue your academic journey.',
};
