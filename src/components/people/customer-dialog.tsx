
'use client';

import { useState, useEffect } from 'react';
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import type { Customer } from './customers-section';

// --- Zod Schema for Form Validation ---
const customerFormSchema = z.object({
  customerName: z.string().min(2, 'Customer name is required.'),
  contactPerson: z.string().optional(),
  contactEmail: z.string().email('Invalid email address.').optional().or(z.literal('')),
  contactPhone: z.string().optional(),
  customerType: z.string().min(1, 'Customer type is required.'),
  isActive: z.boolean().default(true),
  paymentTerms: z.string().default('Net 30'),
  creditLimit: z.coerce.number().optional(),
  billingAddress: z.object({
    street: z.string().min(2, 'Street is required.'),
    city: z.string().min(2, 'City is required.'),
    stateProvince: z.string().min(2, 'State/Province is required.'),
    postalCode: z.string().min(2, 'Postal code is required.'),
    country: z.string().min(2, 'Country is required.'),
  }),
});
export type CustomerFormValues = z.infer<typeof customerFormSchema>;

interface CustomerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customer?: Customer | null;
  onSave: (data: CustomerFormValues) => void;
}

export function CustomerDialog({ open, onOpenChange, customer, onSave }: CustomerDialogProps) {
  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(customerFormSchema),
    defaultValues: customer ? {
      ...customer,
      creditLimit: customer.creditLimit ?? undefined,
    } : {
      customerName: '',
      contactPerson: '',
      contactEmail: '',
      contactPhone: '',
      customerType: '',
      isActive: true,
      paymentTerms: 'Net 30',
      creditLimit: undefined,
      billingAddress: { street: '', city: '', stateProvince: '', postalCode: '', country: '' },
    },
  });

  useEffect(() => {
    if (open) {
      const defaultValues = customer ? {
        ...customer,
        creditLimit: customer.creditLimit ?? undefined,
      } : {
        customerName: '',
        contactPerson: '',
        contactEmail: '',
        contactPhone: '',
        customerType: '',
        isActive: true,
        paymentTerms: 'Net 30',
        creditLimit: undefined,
        billingAddress: { street: '', city: '', stateProvince: '', postalCode: '', country: '' },
      };
      form.reset(defaultValues);
    }
  }, [customer, open, form]);

  const handleSubmit = (data: CustomerFormValues) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{customer ? 'Edit Customer' : 'Add New Customer'}</DialogTitle>
          <DialogDescription>
            Fill in the details for the customer record. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <div className="max-h-[60vh] overflow-y-auto pr-4 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name="customerName" render={({ field }) => <FormItem><FormLabel>Customer Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                <FormField control={form.control} name="contactPerson" render={({ field }) => <FormItem><FormLabel>Contact Person</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                <FormField control={form.control} name="contactEmail" render={({ field }) => <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>} />
                <FormField control={form.control} name="contactPhone" render={({ field }) => <FormItem><FormLabel>Phone</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <FormField control={form.control} name="customerType" render={({ field }) => <FormItem><FormLabel>Customer Type</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select type..." /></SelectTrigger></FormControl><SelectContent><SelectItem value="Wholesale">Wholesale</SelectItem><SelectItem value="Retail">Retail</SelectItem><SelectItem value="Commercial">Commercial</SelectItem></SelectContent></Select><FormMessage /></FormItem>} />
                <FormField control={form.control} name="paymentTerms" render={({ field }) => <FormItem><FormLabel>Payment Terms</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                <FormField control={form.control} name="creditLimit" render={({ field }) => <FormItem><FormLabel>Credit Limit ($)</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>} />
              </div>
              
               <FormField control={form.control} name="isActive" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"><div className="space-y-0.5"><FormLabel>Active Status</FormLabel></div><FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl></FormItem> )} />

              <Separator />
              <h4 className="text-md font-semibold">Billing Address</h4>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="billingAddress.street" render={({ field }) => <FormItem><FormLabel>Street</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="billingAddress.city" render={({ field }) => <FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="billingAddress.stateProvince" render={({ field }) => <FormItem><FormLabel>State / Province</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="billingAddress.postalCode" render={({ field }) => <FormItem><FormLabel>Postal Code</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="billingAddress.country" render={({ field }) => <FormItem><FormLabel>Country</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
               </div>

              {customer && (
                <>
                  <Separator />
                  <h4 className="text-md font-semibold">Export Destinations</h4>
                  <div className="p-4 border rounded-lg bg-muted/50 text-center text-muted-foreground">
                    <p className="text-sm">Management of export destinations is available in the customer detail view.</p>
                  </div>
                </>
              )}
            </div>
            <DialogFooter className="border-t pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit">Save Customer</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
