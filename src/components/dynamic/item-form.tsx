
// src/components/dynamic/item-form.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Loader2 } from 'lucide-react';
import type { MockItem } from '@/lib/mock-item-data';

/**
 * Generic Item Form Component
 * 
 * Purpose: Provides a generic form for both adding new items and editing existing items.
 * Context: Receives categoryType, categoryId, and optionally an itemId and initialData as props.
 * 
 * This component is designed to be reusable across Assets, Inventory, and Locations.
 */

interface ItemFormProps {
  categoryType: string;
  categoryId: string;
  itemId?: string; // Optional: determines if we are in 'edit' mode.
  initialData?: Partial<MockItem>; // Optional: pre-populates the form for editing.
  categoryName: string;
}

export function ItemForm({ categoryType, categoryId, itemId, initialData, categoryName }: ItemFormProps) {
  // --- STATE MANAGEMENT ---
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [dateAcquired, setDateAcquired] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // --- ROUTING ---
  // `useRouter` is the Next.js equivalent of React Router's `useNavigate`.
  const router = useRouter();
  const isEditMode = !!itemId;

  // --- FORM PRE-POPULATION ---
  useEffect(() => {
    // If we are in 'edit' mode and have initial data, pre-fill the form fields.
    if (isEditMode && initialData) {
      setName(initialData.name || '');
      setDescription(initialData.description || '');
      setQuantity(initialData.quantity || 1);
      // Format date for the input type="date" which expects 'YYYY-MM-DD'.
      setDateAcquired(initialData.dateAcquired ? new Date(initialData.dateAcquired).toISOString().split('T')[0] : '');
    }
  }, [isEditMode, initialData]);

  // --- FORM VALIDATION ---
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = 'Name is required.';
    if (quantity <= 0) newErrors.quantity = 'Quantity must be greater than zero.';
    if (!dateAcquired) newErrors.dateAcquired = 'Date acquired is required.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // --- FORM SUBMISSION ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const formData = {
      name,
      description,
      quantity,
      dateAcquired,
      categoryId,
      ...(isEditMode && { id: itemId }), // Include ID if editing
    };

    // --- TODO: Data Persistence ---
    // In a real application, you would replace this with a call to your data service
    // (e.g., a server action or API endpoint) to save the data to Firestore.
    console.log('Simulating form submission...');
    console.log('Form Data:', formData);

    // Simulate network delay for submission.
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSubmitting(false);

    // Redirect user after successful submission.
    // If editing, go back to the detail page. If adding, go back to the list page.
    const redirectPath = isEditMode
      ? `/${categoryType}/${categoryId}/${itemId}`
      : `/${categoryType}/${categoryId}`;
    router.push(redirectPath);
    
    // In a real app, you would likely show a success toast message here.
  };

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            {isEditMode ? `Edit ${initialData?.name || 'Item'}` : 'Add New Item'}
          </CardTitle>
          <CardDescription>
            {isEditMode ? `Update the details for this item.` : `Add a new item to the "${categoryName}" category.`}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Name Field */}
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., John Deere 5075E"
            />
            {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
          </div>

          {/* Description Field */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="A brief description of the item."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Quantity Field */}
            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 0)}
              />
              {errors.quantity && <p className="text-sm text-destructive">{errors.quantity}</p>}
            </div>

            {/* Date Acquired Field */}
            <div className="space-y-2">
              <Label htmlFor="dateAcquired">Date Acquired</Label>
              <Input
                id="dateAcquired"
                type="date"
                value={dateAcquired}
                onChange={(e) => setDateAcquired(e.target.value)}
              />
              {errors.dateAcquired && <p className="text-sm text-destructive">{errors.dateAcquired}</p>}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isEditMode ? 'Save Changes' : 'Add Item'}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
