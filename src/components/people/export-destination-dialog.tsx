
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
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import type { ExportDestination } from './customers-section';

const destinationSchema = z.object({
  destinationName: z.string().min(2, 'Destination name is required.'),
  fullAddressOrDetails: z.string().min(5, 'Address is required.'),
  contactPerson: z.string().optional(),
  contactPhone: z.string().optional(),
  notes: z.string().optional(),
  isActive: z.boolean().default(true),
});

type DestinationFormValues = z.infer<typeof destinationSchema>;

interface ExportDestinationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  destination: ExportDestination | null;
  onSave: (data: DestinationFormValues) => void;
}

export function ExportDestinationDialog({
  open,
  onOpenChange,
  destination,
  onSave,
}: ExportDestinationDialogProps) {
  const form = useForm<DestinationFormValues>({
    resolver: zodResolver(destinationSchema),
    defaultValues: destination || {
      destinationName: '',
      fullAddressOrDetails: '',
      contactPerson: '',
      contactPhone: '',
      notes: '',
      isActive: true,
    },
  });

  useEffect(() => {
    if (open) {
      form.reset(
        destination || {
          destinationName: '',
          fullAddressOrDetails: '',
          contactPerson: '',
          contactPhone: '',
          notes: '',
          isActive: true,
        }
      );
    }
  }, [destination, open, form]);

  const handleSubmit = (data: DestinationFormValues) => {
    onSave(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{destination ? 'Edit' : 'Add'} Export Destination</DialogTitle>
          <DialogDescription>
            Manage a specific delivery location for this customer.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <div className="max-h-[60vh] overflow-y-auto pr-4 space-y-4">
                <FormField control={form.control} name="destinationName" render={({ field }) => ( <FormItem><FormLabel>Destination Name</FormLabel><FormControl><Input placeholder="e.g., Main Warehouse" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="fullAddressOrDetails" render={({ field }) => ( <FormItem><FormLabel>Full Address / Details</FormLabel><FormControl><Textarea placeholder="123 Industrial Pkwy..." {...field} /></FormControl><FormMessage /></FormItem> )} />
                <div className="grid grid-cols-2 gap-4">
                    <FormField control={form.control} name="contactPerson" render={({ field }) => ( <FormItem><FormLabel>Contact Person</FormLabel><FormControl><Input placeholder="Optional" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="contactPhone" render={({ field }) => ( <FormItem><FormLabel>Contact Phone</FormLabel><FormControl><Input placeholder="Optional" {...field} /></FormControl><FormMessage /></FormItem> )} />
                </div>
                <FormField control={form.control} name="notes" render={({ field }) => ( <FormItem><FormLabel>Notes</FormLabel><FormControl><Textarea placeholder="Optional notes about this location" {...field} /></FormControl><FormMessage /></FormItem> )} />
                <FormField control={form.control} name="isActive" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"><div className="space-y-0.5"><FormLabel>Active Destination</FormLabel></div><FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl></FormItem> )} />
            </div>
            <DialogFooter className="border-t pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit">Save Destination</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
