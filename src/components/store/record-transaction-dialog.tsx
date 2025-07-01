'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useEffect } from 'react';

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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';


// Schema for the form, based on inventoryTransactions.ts
// Some fields are optional in the form and will be set programmatically (e.g., recordedById)
const formSchema = z.object({
  timestamp: z.string().min(1, "Timestamp is required."),
  transactionType: z.string({ required_error: "Transaction type is required." }).min(1, "Transaction type is required."),
  linkedItemId: z.string({ required_error: "Item is required." }).min(1, "Item is required."),
  quantity: z.coerce.number().min(0.01, "Quantity must be greater than 0."),
  recipientPersonnelId: z.string().optional(),
  costCenterId: z.string().optional(),
  isCreditTransaction: z.boolean().default(false),
  deductionStatus: z.string().optional(),
  recordedById: z.string().default('current_user_placeholder'), // Placeholder
});

export type RecordTransactionFormValues = z.infer<typeof formSchema>;

interface RecordTransactionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Mock Data for dropdowns
const mockItems = [
    { id: 'item1', name: 'Flour 2kg' },
    { id: 'item2', name: 'Sugar 1kg' },
    { id: 'item3', name: 'Cooking Oil 5L' },
];
const mockPersonnel = [
    { id: 'pers1', name: 'Alice Brown' },
    { id: 'pers2', name: 'Bob White' },
    { id: 'pers3', name: 'Charlie Green' },
];
const mockCostCenters = [
    { id: 'cc1', name: 'Canteen' },
    { id: 'cc2', name: 'Creche' },
    { id: 'cc3', name: 'OVF (Main Office)' },
];
const transactionTypes = [
    "Incoming Purchase", "Issued to Canteen", "Issued to Creche", "Issued to OVF", 
    "Issued for Free Ration", "Issued on Worker Credit", "Return to Store", "Stock Adjustment"
];
const deductionStatuses = ["Pending", "Invoiced to Payroll", "Deducted", "Cancelled"];

const defaultFormValues: Partial<RecordTransactionFormValues> = {
    timestamp: new Date().toISOString().slice(0, 16),
    transactionType: '',
    linkedItemId: '',
    quantity: undefined,
    recipientPersonnelId: '',
    costCenterId: '',
    isCreditTransaction: false,
    deductionStatus: '',
};

export function RecordTransactionDialog({ open, onOpenChange }: RecordTransactionDialogProps) {
  const form = useForm<RecordTransactionFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: defaultFormValues,
  });

  const transactionType = form.watch('transactionType');
  const isCreditTransaction = form.watch('isCreditTransaction');

  useEffect(() => {
    // Reset conditional fields when transactionType changes
    form.resetField('recipientPersonnelId');
    form.resetField('costCenterId');
    form.resetField('isCreditTransaction');
    form.resetField('deductionStatus');
  }, [transactionType, form]);

  useEffect(() => {
    if (transactionType !== 'Issued on Worker Credit') {
        form.setValue('isCreditTransaction', false);
    }
  }, [transactionType, form]);


  function onSubmit(values: RecordTransactionFormValues) {
    // In a real app, this would trigger a Firestore save operation.
    console.log('New Transaction Submitted:', values);
    onOpenChange(false); // Close the dialog on successful submission
    form.reset(defaultFormValues);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Record New Transaction</DialogTitle>
          <DialogDescription>
            Log a new inventory movement. Select a transaction type to see relevant fields.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="timestamp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Timestamp</FormLabel>
                  <FormControl>
                    <Input type="datetime-local" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="transactionType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Transaction Type</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value ?? ''}>
                    <FormControl>
                      <SelectTrigger><SelectValue placeholder="Select a transaction type..." /></SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {transactionTypes.map(type => <SelectItem key={type} value={type}>{type}</SelectItem>)}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div className="grid grid-cols-2 gap-4">
                <FormField
                control={form.control}
                name="linkedItemId"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Item</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value ?? ''}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select an item..." /></SelectTrigger></FormControl>
                        <SelectContent>
                        {mockItems.map(item => <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Quantity</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="0.00" {...field} value={field.value ?? ''} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            
            {/* Conditional Fields */}
            <div className={cn('space-y-4', (transactionType === 'Issued for Free Ration' || transactionType === 'Issued on Worker Credit') ? 'block' : 'hidden')}>
                 <FormField
                    control={form.control}
                    name="recipientPersonnelId"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Recipient</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value ?? ''}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select personnel..." /></SelectTrigger></FormControl>
                            <SelectContent>
                            {mockPersonnel.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>

            <div className={cn('space-y-4', ['Issued to Canteen', 'Issued to Creche', 'Issued to OVF'].includes(transactionType) ? 'block' : 'hidden')}>
                <FormField
                    control={form.control}
                    name="costCenterId"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Cost Center</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value ?? ''}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select a cost center..." /></SelectTrigger></FormControl>
                            <SelectContent>
                            {mockCostCenters.map(cc => <SelectItem key={cc.id} value={cc.id}>{cc.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            
            {transactionType === 'Issued on Worker Credit' && (
                <FormField
                    control={form.control}
                    name="isCreditTransaction"
                    render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>Is Worker Credit Transaction?</FormLabel>
                            </div>
                        </FormItem>
                    )}
                />
            )}

            {isCreditTransaction && (
                <FormField
                    control={form.control}
                    name="deductionStatus"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Deduction Status</FormLabel>
                         <Select onValueChange={field.onChange} value={field.value ?? ''}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select a status..." /></SelectTrigger></FormControl>
                            <SelectContent>
                            {deductionStatuses.map(status => <SelectItem key={status} value={status}>{status}</SelectItem>)}
                            </SelectContent>
                        </Select>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            )}


            <DialogFooter className='pt-4'>
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit">Record Transaction</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
