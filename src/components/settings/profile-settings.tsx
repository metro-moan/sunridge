// src/components/settings/profile-settings.tsx
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { requestPasswordReset, updateProfile } from '@/services/auth';
import { Loader2 } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';

const profileSchema = z.object({
  username: z.string().min(2, 'Username must be at least 2 characters.'),
});

// Mock data - in a real app, this would be fetched from Firestore
const mockUserRecord = {
  personnelFullName: 'Sunridge Admin',
  lastLogin: new Date().toISOString(),
  roles: ['Admin', 'Manager'],
};

export default function ProfileSettings() {
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSendingReset, setIsSendingReset] = useState(false);

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      username: '',
    },
  });

  useEffect(() => {
    if (user) {
      form.setValue('username', user.displayName || '');
    }
  }, [user, form]);

  const handleUpdateUsername = async (values: z.infer<typeof profileSchema>) => {
    if (!user) return;
    setIsSubmitting(true);
    try {
      // In a real app, you'd also update the Firestore 'users' document
      await updateProfile(user, { displayName: values.username });
      toast({
        title: 'Success',
        description: 'Your username has been updated.',
      });
      console.log('Updated username in Firebase Auth. Firestore update would happen here.');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: error.message || 'Failed to update username.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const handleChangePassword = async () => {
      if (!user?.email) {
          toast({ variant: 'destructive', title: 'Error', description: 'No email address found for this user.'});
          return;
      }
      setIsSendingReset(true);
      try {
          await requestPasswordReset(user.email);
          toast({
              title: 'Password Reset Email Sent',
              description: `An email has been sent to ${user.email} with instructions to reset your password.`,
          });
      } catch (error: any) {
           toast({
                variant: 'destructive',
                title: 'Error',
                description: error.message || 'Failed to send password reset email.',
           });
      } finally {
          setIsSendingReset(false);
      }
  }

  if (authLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>Loading your profile information...</CardDescription>
        </CardHeader>
        <CardContent>
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleUpdateUsername)}>
          <CardHeader>
            <CardTitle>My Profile</CardTitle>
            <CardDescription>
              Manage your personal system profile and security settings.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={user?.email || ''} disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="personnelName">Linked Personnel</Label>
              <Input id="personnelName" value={mockUserRecord.personnelFullName} disabled />
            </div>
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <Label htmlFor="username">Username</Label>
                  <FormControl>
                    <Input id="username" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <div className="space-y-2">
              <Label>Assigned Roles</Label>
              <p className="text-sm text-muted-foreground">{mockUserRecord.roles.join(', ')}</p>
            </div>
            <div className="space-y-2">
              <Label>Last Login</Label>
              <p className="text-sm text-muted-foreground">{new Date(mockUserRecord.lastLogin).toLocaleString()}</p>
            </div>
          </CardContent>
          <CardFooter className="flex-wrap justify-between gap-2">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
            <Button type="button" variant="outline" onClick={handleChangePassword} disabled={isSendingReset}>
               {isSendingReset && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Change Password
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
