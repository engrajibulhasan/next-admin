'use client';
import { Button } from '@/components/ui';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { axiosInstance } from '@/configs/axios';
import { cn } from '@/configs';
import { useRouter } from 'next/navigation';
import { ChangeEvent, FormEvent, useState } from 'react';
import { toast } from 'react-hot-toast';

interface LoginFormData {
  email: string;
  password: string;
}

interface LoginResponse {
  // Define your successful login response structure here
  message?: string;
}

export function LoginForm({ className, ...props }: React.ComponentProps<'div'>) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState<LoginFormData>({
    email: '',
    password: '',
  });

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>): void => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleLogin = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);

    // Basic validation
    if (!formData.email || !formData.password) {
      toast.error('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      setIsLoading(false);
      return;
    }
    // try {
    //   console.log("before network request");

    //             const response = await fetch('http://localhost:9000/api/v1/ecommerce-admin-backend-service/system-user/login', {
    //                 method: 'POST',
    //                 headers: {
    //                     'sec-ch-ua-platform': 'Linux',
    //                     'Referer': 'http://localhost:5500/',
    //                     'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36',
    //                     'Accept': 'application/json',
    //                     'sec-ch-ua': '"Chromium";v="140", "Not=A?Brand";v="24", "Google Chrome";v="140"',
    //                     'Content-Type': 'application/json',
    //                     'sec-ch-ua-mobile': '?0'
    //                 },
    //                 body: JSON.stringify({
    //                   email: formData.email,
    //                   password: formData.password,
    //                 }),
    //                  credentials: 'include'
    //             });

    //             const data = await response.json();

    //             if (response.ok) {
    //                 // Success

    //                 console.log('Login response:', data);
    //             } else {
    //                 // Error

    //             }

    //         } catch (error) {
    //             // Network error

    //             console.error('Login error:', error);
    //         } finally {

    //         }

    // try {
    //   // Use the axios instance - much cleaner!
    //   const response = await axiosInstance.post<LoginResponse>('/system-user/login', {
    //     email: formData.email,
    //     password: formData.password,
    //   });

    //   console.log('Login Api Response', response.status === 200);

    //   if (response.status === 200) {
    //     toast.success('Login successful!');
    //     console.log('Login success with 200');
    //     const usersInfo = await v.post<LoginResponse>('/system-user/user');

    //     console.log('User Info:', usersInfo);

    //     // Redirect to dashboard
    //     router.push('/dashboard');
    //     router.refresh(); // Refresh to update auth state
    //   }
    // } catch (error: unknown) {
    //   console.error('Login error:', error);

    //   // Use axiosStatic for isAxiosError check
    //   if (axiosStatic.isAxiosError(error)) {
    //     const axiosError = error;
    //     const errorMessage =
    //       axiosError.response?.data?.message ||
    //       axiosError.response?.data?.error ||
    //       'Login failed. Please try again.';
    //     toast.error(errorMessage);
    //   } else {
    //     toast.error('Login failed. Please try again.');
    //   }
    // } finally {
    //   setIsLoading(false);
    // }
  };

  return (
    <div className={cn('flex flex-col gap-6', className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>Enter your email below to login to your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin}>
            <div className="flex flex-col gap-6">
              <div className="grid gap-3">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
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
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  disabled={isLoading}
                />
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
  );
}
