'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { MultiSelect } from '@/components/ui/multi-select';
import { SearchableCombobox } from '@/components/ui/searchable-combobox';
import { Switch } from '@/components/ui/switch';

// --- Types for Props ---
type User = {
  id: string;
  personnelId: string;
  email: string;
  username: string;
  roleIds: string[];
  isActive: boolean;
};
type Personnel = { id: string; fullName: string; };
type Role = { id: string; roleName: string; };

// --- Zod Schema for Form Validation ---
const userFormSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
  personnelId: z.string().min(1, "You must link a personnel record."),
  username: z.string().min(2, "Username must be at least 2 characters."),
  roleIds: z.array(z.string()).min(1, "At least one role is required."),
  isActive: z.boolean().default(true),
});
export type UserFormValues = z.infer<typeof userFormSchema>;

interface UserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: UserFormValues) => void;
  user: User | null;
  personnelList: Personnel[];
  rolesList: Role[];
}

export function UserDialog({
  open,
  onOpenChange,
  onSave,
  user,
  personnelList,
  rolesList,
}: UserDialogProps) {
  const isEditMode = !!user;

  const form = useForm<UserFormValues>({
    resolver: zodResolver(userFormSchema),
  });

  useEffect(() => {
    if (open) {
      const defaultValues = user
        ? { ...user }
        : { email: '', personnelId: '', username: '', roleIds: [], isActive: true };
      form.reset(defaultValues);
    }
  }, [user, open, form]);

  const handleSubmit = (data: UserFormValues) => {
    onSave(data);
    onOpenChange(false);
  };
  
  const personnelOptions = personnelList.map(p => ({ value: p.id, label: p.fullName }));
  const roleOptions = rolesList.map(r => ({ value: r.id, label: r.roleName }));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEditMode ? 'Edit User' : 'Invite New User'}</DialogTitle>
          <DialogDescription>
            {isEditMode ? "Update the user's details below." : "Enter the new user's details. An invitation will be sent."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 py-2">
             <div className="max-h-[60vh] overflow-y-auto pr-4 space-y-4">
                <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="user@example.com" {...field} disabled={isEditMode} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="personnelId" render={({ field }) => (
                    <FormItem><FormLabel>Link to Personnel</FormLabel><FormControl><SearchableCombobox options={personnelOptions} value={field.value} onChange={field.onChange} placeholder="Select personnel..." disabled={isEditMode} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="username" render={({ field }) => (
                    <FormItem><FormLabel>Username</FormLabel><FormControl><Input placeholder="e.g., jsmith" {...field} /></FormControl><FormMessage /></FormItem>
                )} />
                <FormField control={form.control} name="roleIds" render={({ field }) => (
                    <FormItem><FormLabel>Roles</FormLabel><FormControl><MultiSelect options={roleOptions} selected={field.value} onChange={field.onChange} placeholder="Select roles..." /></FormControl><FormMessage /></FormItem>
                )} />
                 {isEditMode && (
                    <FormField control={form.control} name="isActive" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"><div className="space-y-0.5"><FormLabel>Active Status</FormLabel></div><FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl></FormItem> )} />
                )}
             </div>
            <DialogFooter className="border-t pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit">Save Changes</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
