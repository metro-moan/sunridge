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
import { Textarea } from '@/components/ui/textarea';
import { MultiSelect } from '@/components/ui/multi-select';
import { mockPermissions } from './roles-tab';

// --- Types for Props ---
type Role = {
  id: string;
  roleName: string;
  description?: string;
  permissions: string[];
};

// --- Zod Schema for Form Validation ---
const roleFormSchema = z.object({
  id: z.string().min(2, 'Role ID must be at least 2 characters.').regex(/^[a-z_]+$/, 'ID can only contain lowercase letters and underscores.'),
  roleName: z.string().min(2, 'Role name must be at least 2 characters.'),
  description: z.string().optional(),
  permissions: z.array(z.string()).min(1, 'At least one permission is required.'),
});
export type RoleFormValues = z.infer<typeof roleFormSchema>;

interface RoleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (data: RoleFormValues) => void;
  role: Role | null;
}

export function RoleDialog({
  open,
  onOpenChange,
  onSave,
  role,
}: RoleDialogProps) {
  const isEditMode = !!role;

  const form = useForm<RoleFormValues>({
    resolver: zodResolver(roleFormSchema),
  });

  useEffect(() => {
    if (open) {
      const defaultValues = role
        ? { ...role, description: role.description || '' }
        : { id: '', roleName: '', description: '', permissions: [] };
      form.reset(defaultValues);
    }
  }, [role, open, form]);

  const handleSubmit = (data: RoleFormValues) => {
    onSave(data);
    onOpenChange(false);
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{isEditMode ? 'Edit Role' : 'Create New Role'}</DialogTitle>
          <DialogDescription>
            {isEditMode ? "Update the role's details below." : "Define a new role and assign its permissions."}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4 py-2">
            <div className="max-h-[60vh] overflow-y-auto pr-4 space-y-4">
              <FormField control={form.control} name="id" render={({ field }) => (
                <FormItem><FormLabel>Role ID</FormLabel><FormControl><Input placeholder="e.g., farm_manager" {...field} disabled={isEditMode} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="roleName" render={({ field }) => (
                <FormItem><FormLabel>Role Name</FormLabel><FormControl><Input placeholder="e.g., Farm Manager" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem><FormLabel>Description</FormLabel><FormControl><Textarea placeholder="A short description of this role's purpose." {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="permissions" render={({ field }) => (
                <FormItem><FormLabel>Permissions</FormLabel><FormControl><MultiSelect options={mockPermissions} selected={field.value} onChange={field.onChange} placeholder="Select permissions..." /></FormControl><FormMessage /></FormItem>
              )} />
            </div>
            <DialogFooter className="border-t pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit">Save Role</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
