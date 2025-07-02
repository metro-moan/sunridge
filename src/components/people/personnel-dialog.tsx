
'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { Personnel } from './personnel-section';

// --- Zod Schema for Form Validation ---
const personnelFormSchema = z.object({
  personnelNumber: z.string().min(2, 'Personnel number is required.'),
  fullName: z.string().min(2, 'Full name is required.'),
  companyPosition: z.string().min(2, 'Position is required.'),
  department: z.string().min(2, 'Department is required.'),
  employmentStatus: z.string().min(1, 'Status is required.'),
  contactNumber: z.string().optional(),
  email: z.string().email('Invalid email address.').optional().or(z.literal('')),
  // Optional Fields
  gender: z.string().optional(),
  dateOfBirth: z.string().optional(),
  idNumber: z.string().optional(),
  address: z.string().optional(),
  dateOfHire: z.string().optional(),
  bankName: z.string().optional(),
  bankAccountName: z.string().optional(),
  bankAccountNumber: z.string().optional(),
  assignedKeyTagId: z.string().optional(),
  biometricID: z.string().optional(),
});
export type PersonnelFormValues = z.infer<typeof personnelFormSchema>;

interface PersonnelDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    personnel?: Personnel | null;
    onSave: (data: PersonnelFormValues) => void;
}

export function PersonnelDialog({ open, onOpenChange, personnel, onSave }: PersonnelDialogProps) {
  const form = useForm<PersonnelFormValues>({
    resolver: zodResolver(personnelFormSchema),
    defaultValues: personnel || {
      personnelNumber: '',
      fullName: '',
      companyPosition: '',
      department: '',
      employmentStatus: 'Active',
    },
  });

  useEffect(() => {
    if (open) {
      const defaultValues = personnel || {
        personnelNumber: `P${Math.floor(1000 + Math.random() * 9000)}`,
        fullName: '',
        companyPosition: '',
        department: '',
        employmentStatus: 'Active',
      };
      form.reset(defaultValues);
    }
  }, [personnel, open, form]);

  const handleSubmit = (data: PersonnelFormValues) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{personnel ? 'Edit Personnel' : 'Add New Personnel'}</DialogTitle>
          <DialogDescription>
            Fill in the details for the personnel record. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <div className="max-h-[60vh] overflow-y-auto pr-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="personnelNumber" render={({ field }) => <FormItem><FormLabel>Personnel #</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="fullName" render={({ field }) => <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="companyPosition" render={({ field }) => <FormItem><FormLabel>Position</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="department" render={({ field }) => <FormItem><FormLabel>Department / Team</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="email" render={({ field }) => <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="contactNumber" render={({ field }) => <FormItem><FormLabel>Contact Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                </div>
                 <FormField control={form.control} name="employmentStatus" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Employment Status</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select a status" /></SelectTrigger></FormControl>
                        <SelectContent>
                            <SelectItem value="Active">Active</SelectItem>
                            <SelectItem value="On Leave">On Leave</SelectItem>
                            <SelectItem value="Terminated">Terminated</SelectItem>
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )} />

                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>Advanced Details (Optional)</AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                            <h3 className="text-sm font-semibold text-muted-foreground">Personal</h3>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField control={form.control} name="idNumber" render={({ field }) => <FormItem><FormLabel>ID Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="gender" render={({ field }) => <FormItem><FormLabel>Gender</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="dateOfBirth" render={({ field }) => <FormItem><FormLabel>Date of Birth</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="dateOfHire" render={({ field }) => <FormItem><FormLabel>Date of Hire</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>} />
                             </div>
                             <FormField control={form.control} name="address" render={({ field }) => <FormItem><FormLabel>Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                            <h3 className="text-sm font-semibold text-muted-foreground pt-4">Financial</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <FormField control={form.control} name="bankName" render={({ field }) => <FormItem><FormLabel>Bank Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="bankAccountName" render={({ field }) => <FormItem><FormLabel>Bank Account Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="bankAccountNumber" render={({ field }) => <FormItem><FormLabel>Bank Account Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                            </div>
                            <h3 className="text-sm font-semibold text-muted-foreground pt-4">Identification</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField control={form.control} name="assignedKeyTagId" render={({ field }) => <FormItem><FormLabel>Key Tag ID</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="biometricID" render={({ field }) => <FormItem><FormLabel>Biometric ID</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>

            <DialogFooter className="border-t pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit">Save Personnel</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
