'use client';

import { ChangeEvent, FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'react-hot-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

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
import { axiosInstance, cn } from '@/configs';
import { apiEndPoints } from '@/constants';
import { loginSchema } from '@/validations';
import { LoginFormType } from '@/types';
import { useLoginMutation } from '@/store/services/login';

export const LoginPageContent = ({ className, ...props }: React.ComponentProps<'div'>) => {
  const router = useRouter();
  const [loginMutationHandler, loginMutationStatus] = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(loginSchema) });

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const loginHandler = async (data: LoginFormType) => {
    setIsLoading(true);

    const options = {
      url: apiEndPoints.apiRoute.auth.login.path,
      method: apiEndPoints.apiRoute.auth.login.method,
      headers: { 'Content-Type': 'application/json' },
      data: JSON.stringify(data),
    };

    // login through next js api route
    // const res = await axiosInstance(options);
    // setIsLoading(false);

    // if (res.data.type === 'ERROR') {
    //   toast.error(
    //     `${res.data.body.message || res.data.message || 'Something went wrong, please try again!'}`
    //   );
    // } else {
    //   toast.success(`${res.data.body.message || res.data.message || 'Login successful!'}`);
    //   router.push('/dashboard');
    // }

    // login without next js api route
    try {
      const res = await loginMutationHandler(data).unwrap();
      toast.success(`${res.data?.msg || 'Login successful!'}`);
      router.push('/dashboard');
    } catch (err: any) {
      toast.error(`${err?.message || 'Something went wrong, please try again!'}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <div className={cn('flex flex-col gap-6', className)} {...props}>
          <Card>
            <CardHeader>
              <CardTitle>Login to your account</CardTitle>
              <CardDescription>Enter your email below to login to your account</CardDescription>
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
  );
};
