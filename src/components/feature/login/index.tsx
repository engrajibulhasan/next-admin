'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from '@/components/ui';
import { cn } from '@/configs';
import { useAppDispatch } from '@/hooks';
import { LoginFormType, loginSchema } from '@/validations';
import { GalleryVerticalEnd } from 'lucide-react';

export const LoginPageContent = ({ className, ...props }: React.ComponentProps<'div'>) => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormType>({ resolver: zodResolver(loginSchema) });

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const loginHandler = async (data: LoginFormType) => {
    setIsLoading(true);

    // const options = {
    //   url: apiEndPoints.apiRoute.auth.login.path,
    //   method: apiEndPoints.apiRoute.auth.login.method,
    //   headers: { 'Content-Type': 'application/json' },
    //   data: JSON.stringify(data),
    // };

    // try {
    //   const res = await axiosInstance(options);

    //   dispatch(
    //     setToken({
    //       accessToken: res.data.body.access_token,
    //       refreshToken: res.data.body.refresh_token,
    //     })
    //   );

    //   toast.success(`${res.data.body.msg || 'Login successful!'}`);
    //   setIsLoading(false);
    //   router.push('/dashboard');
    // } catch (err: any) {
    //   toast.error(
    //     `${err.response.data.body.message || err.message || 'Something went wrong, please try again!'}`
    //   );
    //   setIsLoading(false);
    // }
    router.push('/dashboard');
  };

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col gap-4 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <a href="#" className="flex items-center gap-2 font-medium">
            <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
              <GalleryVerticalEnd className="size-4" />
            </div>
            Yaana
          </a>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-md">
            {/* Form Started */}
            <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
              <div className="w-full max-w-sm">
                <div className={cn('flex flex-col gap-6', className)} {...props}>
                  <Card>
                    <CardHeader>
                      <CardTitle>Login to your account</CardTitle>
                      <CardDescription>
                        Enter your email below to login to your account
                      </CardDescription>
                    </CardHeader>

                    <CardContent>
                      <form onSubmit={handleSubmit(loginHandler)}>
                        <div className="flex flex-col gap-6">
                          <div className="grid gap-3">
                            <Label htmlFor="email">Email</Label>
                            <Input
                              id="email"
                              type="text"
                              {...register('email')}
                              placeholder="m@example.com"
                              disabled={isLoading}
                            />
                            {errors.email && (
                              <div>
                                <Label className="text-red-400">{errors.email.message}</Label>
                              </div>
                            )}
                          </div>
                          <div className="grid gap-3">
                            <div className="flex items-center">
                              <Label htmlFor="password">Password</Label>
                              <a
                                href="#"
                                className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                              >
                                Forgot your password?
                              </a>
                            </div>
                            <Input
                              id="password"
                              type="password"
                              {...register('password')}
                              disabled={isLoading}
                            />
                            {errors.password && (
                              <div>
                                <Label className="text-red-400">{errors.password.message}</Label>
                              </div>
                            )}
                          </div>
                          <div className="flex flex-col gap-3">
                            <Button type="submit" className="w-full" disabled={isLoading}>
                              {isLoading ? 'Logging in...' : 'Login'}
                            </Button>
                          </div>
                        </div>
                      </form>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
            {/* Form Ends */}
          </div>
        </div>
      </div>
      <div className="bg-muted relative hidden lg:block">
        <img
          src="/security.jpg"
          alt="Image"
          className="absolute inset-0 h-full w-full object-cover dark:brightness-[0.65] "
        />
      </div>
    </div>
  );
};
