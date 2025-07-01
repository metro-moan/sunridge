'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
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

// Schema for the form, based on inventoryItems.ts
const formSchema = z.object({
  itemName: z.string().min(2, { message: 'Item name must be at least 2 characters.' }),
  unitOfMeasure: z.string().min(1, { message: 'Unit of measure is required.' }),
  category: z.string().min(2, { message: 'Category is required.' }),
  currentQuantity: z.coerce.number().default(0),
  reorderLevel: z.coerce.number().optional(),
  lastPurchasePrice: z.coerce.number().optional(),
  lastPurchaseDate: z.string().optional(),
});

export type AddItemFormValues = z.infer<typeof formSchema>;

interface AddItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const defaultFormValues: AddItemFormValues = {
  itemName: '',
  unitOfMeasure: '',
  category: '',
  currentQuantity: 0,
  reorderLevel: undefined,
  lastPurchasePrice: undefined,
  lastPurchaseDate: '',
};

export function AddItemDialog({ open, onOpenChange }: AddItemDialogProps) {
  const form = useForm<AddItemFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: defaultFormValues,
  });

  function onSubmit(values: AddItemFormValues) {
    // In a real app, this would trigger a Firestore save operation.
    console.log('New Inventory Item Submitted:', values);
    onOpenChange(false); // Close the dialog on successful submission
    form.reset(defaultFormValues); // Reset form for next time
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Inventory Item</DialogTitle>
          <DialogDescription>
            Enter the details for the new item to add it to the inventory master list.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 py-4">
            <FormField
              control={form.control}
              name="itemName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Item Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Flour 2kg" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-4">
                <FormField
                control={form.control}
                name="unitOfMeasure"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Unit of Measure</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., kg, L, Each" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., Food Item" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <FormField
                    control={form.control}
                    name="currentQuantity"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Initial Quantity</FormLabel>
                        <FormControl>
                            <Input type="number" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="reorderLevel"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Reorder Level</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="Optional" {...field} value={field.value ?? ''} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <div className="grid grid-cols-2 gap-4">
                 <FormField
                    control={form.control}
                    name="lastPurchasePrice"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Purchase Price</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="Optional" {...field} value={field.value ?? ''} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="lastPurchaseDate"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Purchase Date</FormLabel>
                        <FormControl>
                            <Input type="date" {...field} value={field.value ?? ''} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <DialogFooter className="pt-4">
                <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
                <Button type="submit">Add Item</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
