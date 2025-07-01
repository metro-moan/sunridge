
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import { z } from 'zod';
import { useEffect, useState } from 'react';
import { X, PlusCircle } from 'lucide-react';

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
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Schema for a single inventory item
const itemSchema = z.object({
  itemName: z.string().min(2, { message: 'Item name must be at least 2 characters.' }),
  unitOfMeasure: z.string().min(1, { message: 'Unit is required.' }),
  category: z.string().min(2, { message: 'Category is required.' }),
  currentQuantity: z.coerce.number().min(0, "Quantity can't be negative.").default(0),
  reorderLevel: z.coerce.number().optional(),
  lastPurchasePrice: z.coerce.number().optional(),
  lastPurchaseDate: z.string().optional(),
});

// Schema for the entire form, which now handles an array of items
const batchFormSchema = z.object({
  items: z.array(itemSchema).min(1, 'You must add at least one item.'),
});

type AddItemBatchFormValues = z.infer<typeof batchFormSchema>;

interface AddItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const defaultItemValues: z.infer<typeof itemSchema> = {
  itemName: '',
  unitOfMeasure: '',
  category: '',
  currentQuantity: 0,
  reorderLevel: undefined,
  lastPurchasePrice: undefined,
  lastPurchaseDate: '',
};

export function AddItemDialog({ open, onOpenChange }: AddItemDialogProps) {
  const [isBatchMode, setIsBatchMode] = useState(false);

  const form = useForm<AddItemBatchFormValues>({
    resolver: zodResolver(batchFormSchema),
    defaultValues: {
      items: [defaultItemValues],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'items',
  });

  // When the dialog closes, reset the form and batch mode state
  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        form.reset({ items: [defaultItemValues] });
        setIsBatchMode(false);
      }, 150);
    }
  }, [open, form]);

  const handleBatchModeChange = (checked: boolean) => {
    setIsBatchMode(checked);
    if (!checked) {
      // When switching back to single mode, keep only the first item
      const currentItems = form.getValues('items');
      form.setValue('items', [currentItems[0] || defaultItemValues]);
    }
  };

  function onSubmit(values: AddItemBatchFormValues) {
    // Filter out any completely empty rows that might have been added
    const submittedItems = values.items.filter(item => item.itemName?.trim());

    if (submittedItems.length > 0) {
      // In a real app, this would trigger a Firestore save operation for each item.
      console.log('Submitted Inventory Items:', submittedItems);
      onOpenChange(false);
    } else {
      // You could show a toast message here
      console.error("No valid items to submit.");
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-4xl">
        <DialogHeader>
          <DialogTitle>Add New Inventory Item(s)</DialogTitle>
          <DialogDescription>
            Enter the details for the new item(s). Enable batch mode to add multiple items at once.
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center space-x-2 pt-4">
          <Switch
            id="batch-mode"
            checked={isBatchMode}
            onCheckedChange={handleBatchModeChange}
          />
          <Label htmlFor="batch-mode">Enable Batch Mode</Label>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="max-h-[55vh] overflow-y-auto pr-4 space-y-4">
              {fields.map((field, index) => (
                <div key={field.id} className="p-4 border rounded-lg relative space-y-4 bg-muted/50">
                   {isBatchMode && (
                     <div className="flex justify-between items-center">
                       <h3 className="font-semibold">Item #{index + 1}</h3>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-destructive"
                          onClick={() => remove(index)}
                          disabled={fields.length <= 1}
                        >
                          <X className="h-4 w-4" />
                          <span className="sr-only">Remove Item</span>
                        </Button>
                     </div>
                  )}

                  <FormField
                    control={form.control}
                    name={`items.${index}.itemName`}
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
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name={`items.${index}.unitOfMeasure`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Unit of Measure</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value ?? ''}>
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select a unit" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                <SelectItem value="kg">kg</SelectItem>
                                <SelectItem value="Liters">Liters</SelectItem>
                                <SelectItem value="Units">Units</SelectItem>
                                <SelectItem value="Loaves">Loaves</SelectItem>
                                </SelectContent>
                            </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name={`items.${index}.category`}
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
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <FormField
                      control={form.control}
                      name={`items.${index}.currentQuantity`}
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
                      name={`items.${index}.reorderLevel`}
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
                    <FormField
                      control={form.control}
                      name={`items.${index}.lastPurchasePrice`}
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
                      name={`items.${index}.lastPurchaseDate`}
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
                </div>
              ))}
            </div>

            {isBatchMode && (
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => append(defaultItemValues)}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Another Item
              </Button>
            )}

            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit">{isBatchMode ? `Add ${fields.length} Item(s)` : 'Add Item'}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
