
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
import { Switch } from '@/components/ui/switch';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { MultiSelect } from '../ui/multi-select';
import { Textarea } from '../ui/textarea';
import type { Supplier } from './suppliers-section';

const categoryOptions = [
    { value: 'Seeds', label: 'Seeds' },
    { value: 'Fertilizers', label: 'Fertilizers' },
    { value: 'Heavy Machinery', label: 'Heavy Machinery' },
    { value: 'Parts', label: 'Parts' },
    { value: 'Animal Feed', label: 'Animal Feed' },
    { value: 'Fuel', label: 'Fuel' },
];

// --- Zod Schema for Form Validation ---
const supplierFormSchema = z.object({
  supplierName: z.string().min(2, 'Supplier name is required.'),
  contactPerson: z.string().optional(),
  contactEmail: z.string().email('Invalid email address.').optional().or(z.literal('')),
  contactPhone: z.string().optional(),
  categories: z.array(z.string()).min(1, 'At least one category is required.'),
  isActive: z.boolean().default(true),
  address: z.string().optional(),
  paymentTerms: z.string().optional(),
  creditLimit: z.coerce.number().optional(),
  taxIdVatNumber: z.string().optional(),
  bankDetails: z.object({
    bankName: z.string().optional(),
    accountName: z.string().optional(),
    accountNumber: z.string().optional(),
    swiftBic: z.string().optional(),
  }).optional(),
});
export type SupplierFormValues = z.infer<typeof supplierFormSchema>;

interface SupplierDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  supplier?: Supplier | null;
  onSave: (data: SupplierFormValues) => void;
}

export function SupplierDialog({ open, onOpenChange, supplier, onSave }: SupplierDialogProps) {
  const form = useForm<SupplierFormValues>({
    resolver: zodResolver(supplierFormSchema),
  });

  useEffect(() => {
    if (open) {
      const defaultValues = supplier || {
        supplierName: '',
        contactPerson: '',
        contactEmail: '',
        contactPhone: '',
        categories: [],
        isActive: true,
        address: '',
        paymentTerms: 'Net 30',
        creditLimit: undefined,
        taxIdVatNumber: '',
        bankDetails: { bankName: '', accountName: '', accountNumber: '', swiftBic: '' },
      };
      form.reset(defaultValues);
    }
  }, [supplier, open, form]);

  const handleSubmit = (data: SupplierFormValues) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{supplier ? 'Edit Supplier' : 'Add New Supplier'}</DialogTitle>
          <DialogDescription>
            Fill in the details for the supplier record. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
             <div className="max-h-[60vh] overflow-y-auto pr-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="supplierName" render={({ field }) => <FormItem><FormLabel>Supplier Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="contactPerson" render={({ field }) => <FormItem><FormLabel>Contact Person</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="contactEmail" render={({ field }) => <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="contactPhone" render={({ field }) => <FormItem><FormLabel>Phone</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                </div>
                 <FormField control={form.control} name="categories" render={({ field }) => <FormItem><FormLabel>Supplier Categories</FormLabel><FormControl><MultiSelect options={categoryOptions} selected={field.value} onChange={field.onChange} /></FormControl><FormMessage /></FormItem>} />
                 <FormField control={form.control} name="address" render={({ field }) => <FormItem><FormLabel>Address</FormLabel><FormControl><Textarea placeholder="123 Main St..." {...field} /></FormControl><FormMessage /></FormItem>} />
                <FormField control={form.control} name="isActive" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"><div className="space-y-0.5"><FormLabel>Active Status</FormLabel></div><FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl></FormItem> )} />
                
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>Financial Details (Optional)</AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <FormField control={form.control} name="paymentTerms" render={({ field }) => <FormItem><FormLabel>Payment Terms</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="creditLimit" render={({ field }) => <FormItem><FormLabel>Credit Limit</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="taxIdVatNumber" render={({ field }) => <FormItem><FormLabel>Tax ID / VAT</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                            </div>
                            <h4 className="font-medium text-sm pt-2">Bank Details</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField control={form.control} name="bankDetails.bankName" render={({ field }) => <FormItem><FormLabel>Bank Name</FormLabel><FormControl><Input {...field} value={field.value ?? ''} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="bankDetails.accountName" render={({ field }) => <FormItem><FormLabel>Account Name</FormLabel><FormControl><Input {...field} value={field.value ?? ''} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="bankDetails.accountNumber" render={({ field }) => <FormItem><FormLabel>Account Number</FormLabel><FormControl><Input {...field} value={field.value ?? ''} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="bankDetails.swiftBic" render={({ field }) => <FormItem><FormLabel>SWIFT / BIC</FormLabel><FormControl><Input {...field} value={field.value ?? ''} /></FormControl><FormMessage /></FormItem>} />
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
             </div>
            <DialogFooter className="border-t pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit">Save Supplier</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
