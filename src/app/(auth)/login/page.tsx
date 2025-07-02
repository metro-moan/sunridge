// src/app/(auth)/login/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Leaf, Mail, Loader2, Lock } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { signInWithEmailPassword, signInWithGoogle, requestPasswordReset, signOutUser } from '@/services/auth';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/hooks/use-auth';
import { LoadingScreen } from '@/components/layout/loading-screen';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';


const loginSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email.' }),
  password: z.string().min(1, { message: 'Password is required.' }),
});

const resetSchema = z.object({
  email: z.string().email({ message: 'Please enter a valid email to reset your password.' }),
});

const SessionPrompt = () => {
    const { user, setShowSessionPrompt } = useAuth();
    const [loading, setLoading] = useState(false);

    const handleContinue = () => {
        setShowSessionPrompt(false);
        // The useEffect in LoginPage will now handle the redirect.
    }

    const handleSwitchAccount = async () => {
        setLoading(true);
        await signOutUser();
        // The onAuthStateChanged listener will handle state updates
        // and this component will unmount, causing LoginPage to show the login form.
    }
    
    if (loading) return <LoadingScreen message="Signing out..."/>

    return (
         <Card className="w-full max-w-md shadow-2xl">
            <CardHeader className="text-center">
                <Avatar className="mx-auto h-20 w-20">
                    <AvatarImage src={user?.photoURL || `https://placehold.co/100x100.png`} alt={user?.displayName || 'User'} data-ai-hint="person"/>
                    <AvatarFallback>{user?.displayName?.charAt(0) || user?.email?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <CardTitle className="mt-4 font-headline text-2xl">Welcome Back</CardTitle>
                <CardDescription>{user?.displayName || user?.email}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <Button onClick={handleContinue} className="w-full">Continue Session</Button>
                 <Button variant="outline" onClick={handleSwitchAccount} className="w-full">Use a Different Account</Button>
            </CardContent>
        </Card>
    )
}

const LoginForm = () => {
  const router = useRouter();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [isResetView, setIsResetView] = useState(false);

  const form = useForm({
    resolver: zodResolver(isResetView ? resetSchema : loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const handleLogin = async (values: z.infer<typeof loginSchema>) => {
    setLoading(true);
    try {
      await signInWithEmailPassword(values.email, values.password);
      // Let the main useEffect handle the redirect
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: error.message || 'An unknown error occurred.',
      });
    } finally {
      setLoading(false);
    }
  };
  
  const handlePasswordReset = async (values: z.infer<typeof resetSchema>) => {
      setLoading(true);
      try {
        await requestPasswordReset(values.email);
        toast({
            title: 'Password Reset Email Sent',
            description: 'Please check your inbox for instructions to reset your password.',
        });
        setIsResetView(false); // Switch back to login view
      } catch (error: any) {
         toast({
            variant: 'destructive',
            title: 'Reset Failed',
            description: error.message || 'An unknown error occurred.',
        });
      } finally {
        setLoading(false);
      }
  }

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
      // Let the main useEffect handle the redirect
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Google Login Failed',
        description: error.message || 'An unknown error occurred.',
      });
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (values: any) => {
    if (isResetView) {
        handlePasswordReset(values);
    } else {
        handleLogin(values);
    }
  }
  
  const toggleView = () => {
      setIsResetView(!isResetView);
      form.reset();
  }

  return (
      <Card className="w-full max-w-md shadow-2xl">
      <CardHeader className="text-center">
        <Leaf className="mx-auto h-12 w-12 text-primary" />
        <CardTitle className="mt-4 font-headline text-3xl">Welcome to Sunridge Pro</CardTitle>
        <CardDescription>{isResetView ? "Enter your email to reset your password" : "Log in to access your farm dashboard"}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input type="email" placeholder="you@example.com" className="pl-10" {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {!isResetView && (
                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Password</FormLabel>
                         <FormControl>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                <Input type="password" placeholder="••••••••" className="pl-10" {...field} />
                            </div>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            )}
            
            <Button type="submit" className="w-full" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isResetView ? "Send Reset Link" : "Log In"}
            </Button>
          </form>
        </Form>
        
        <div className="text-center mt-4">
            <Button variant="link" onClick={toggleView}>
                {isResetView ? "Back to Login" : "Forgot Password?"}
            </Button>
        </div>

        <Separator className="my-6" />

        <div className="text-center text-sm text-muted-foreground mb-4">Or sign in with</div>
        <Button variant="outline" className="w-full" onClick={handleGoogleLogin} disabled={loading}>
          {loading ? (
             <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
             <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 21.2 173.4 58.2l-67.2 64.7C324.5 97.4 289.3 80 248 80c-82.6 0-150 67.4-150 150s67.4 150 150 150c94.5 0 135.3-72.2 138.8-106.3H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"></path></svg>
          )}
          Google
        </Button>
      </CardContent>
    </Card>
  )
}

export default function LoginPage() {
    const { user, loading, showSessionPrompt } = useAuth();
    const router = useRouter();

    useEffect(() => {
        // This effect handles redirecting a user who has successfully authenticated
        // and does not need a session prompt (e.g., after an explicit login).
        if (!loading && user && !showSessionPrompt) {
            router.replace('/dashboard');
        }
    }, [user, loading, showSessionPrompt, router]);

    if (loading) {
        return <LoadingScreen message="Checking session..." />;
    }

    if (showSessionPrompt && user) {
        return <SessionPrompt />;
    }
    
    // If there is no user, show the login form.
    // Also handles the brief moment after logging out before a redirect might occur.
    if (!user) {
        return <LoginForm />;
    }

    // Fallback case: user exists, but we're waiting for the redirect effect to run.
    return <LoadingScreen message="Redirecting..." />;
}
