
// src/app/(app)/[categoryType]/[categoryId]/[itemId]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter, notFound } from 'next/navigation';

import type { MockItem } from '@/lib/mock-item-data';
import { fetchItemById } from '@/lib/mock-item-data';
import { mockCategories } from '@/lib/data';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Home, Edit, Trash2, ArrowLeft } from 'lucide-react';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

/**
 * Dynamic Item Detail Page
 * 
 * Purpose: Displays all information for a single, specific item from any category.
 * Context: Reads `categoryType`, `categoryId`, and `itemId` from URL parameters.
 */
export default function DynamicDetailPage() {
  // --- STATE MANAGEMENT ---
  const [item, setItem] = useState<MockItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newNote, setNewNote] = useState('');
  
  // --- ROUTING & PARAMETERS ---
  const params = useParams();
  const router = useRouter();
  const categoryType = params.categoryType as string;
  const categoryId = params.categoryId as string;
  const itemId = params.itemId as string;

  // --- DATA FETCHING ---
  useEffect(() => {
    // This effect fetches the specific item's details.
    const loadItem = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const fetchedItem = await fetchItemById(categoryType, itemId);
        if (fetchedItem) {
          setItem(fetchedItem);
        } else {
          // If no item is found, trigger Next.js's "Not Found" page.
          return notFound();
        }
      } catch (e) {
        setError('Failed to load item details.');
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };

    if (categoryType && itemId) {
      loadItem();
    }
  }, [categoryType, itemId]);

  // --- ACTIONS ---
  const handleAddNote = () => {
    if (!newNote.trim()) return;
    // --- TODO: Data Persistence ---
    // In a real app, this would save the new note to the database for this item.
    console.log(`Adding note to item ${itemId}: "${newNote}"`);
    setNewNote(''); // Clear input after "saving".
    // You would then re-fetch the item or update the local state to show the new note.
    alert("Note added (simulated). Check the console.");
  };

  const handleDelete = () => {
    // --- TODO: Data Persistence ---
    // In a real app, this would perform a soft-delete operation in the database.
    console.log(`Deleting item ${itemId}...`);
    alert(`Item ${item?.name} has been deleted (simulated).`);
    // Redirect back to the list page after deletion.
    router.push(`/${categoryType}/${categoryId}`);
  };

  // --- RENDERING ---
  if (isLoading) {
    return <Skeleton className="h-96 w-full" />;
  }

  if (error) {
    return <div className="text-destructive text-center p-8">{error}</div>;
  }

  if (!item) {
    return notFound();
  }

  const categoryName = mockCategories[categoryType.charAt(0).toUpperCase() + categoryType.slice(1) as keyof typeof mockCategories]?.find(c => c.slug === categoryId)?.name || '';

  // Helper for displaying item details cleanly.
  const DetailRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <div className="grid grid-cols-3 gap-4 py-2">
      <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
      <dd className="text-sm col-span-2">{value}</dd>
    </div>
  );

  return (
    <div className="space-y-6">
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem><BreadcrumbLink asChild><Link href="/dashboard"><Home className="h-4 w-4" /></Link></BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbLink asChild><Link href={`/${categoryType.toLowerCase()}`} className="capitalize">{categoryType}</Link></BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbLink asChild><Link href={`/${categoryType}/${categoryId}`}>{categoryName}</Link></BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbPage>{item.name}</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>

        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="font-headline text-3xl">{item.name}</CardTitle>
                        <CardDescription>Detailed information for this item.</CardDescription>
                    </div>
                    <div className="flex gap-2">
                         <Button variant="outline" asChild>
                            <Link href={`/${categoryType}/${categoryId}`}>
                                <ArrowLeft className="mr-2 h-4 w-4" />
                                Back to List
                            </Link>
                        </Button>
                        <Button asChild>
                            <Link href={`/${categoryType}/${categoryId}/${itemId}/edit`}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                            </Link>
                        </Button>
                         <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="destructive"><Trash2 className="mr-2 h-4 w-4" />Delete</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the item "{item.name}".
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <dl className="divide-y">
                    <DetailRow label="Item ID" value={item.id} />
                    <DetailRow label="Description" value={item.description || 'N/A'} />
                    <DetailRow label="Quantity" value={item.quantity} />
                    <DetailRow label="Date Acquired" value={new Date(item.dateAcquired).toLocaleDateString()} />
                </dl>
                
                <Separator className="my-6" />

                {/* Notes Section */}
                <div>
                    <h3 className="text-lg font-semibold mb-4">Notes</h3>
                    <div className="space-y-4">
                        {/* Display existing notes */}
                        <div className="space-y-3 max-h-48 overflow-y-auto pr-4">
                            {item.notes && item.notes.length > 0 ? (
                                item.notes.map((note, index) => (
                                    <div key={index} className="text-sm p-3 border rounded-md bg-muted/50">
                                        <p className="font-medium">{note.text}</p>
                                        <p className="text-xs text-muted-foreground mt-1">by {note.author} on {new Date(note.date).toLocaleDateString()}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-muted-foreground">No notes yet for this item.</p>
                            )}
                        </div>
                        
                        {/* Add a new note */}
                        <div className="space-y-2 pt-4 border-t">
                            <Label htmlFor="new-note">Add a new note</Label>
                            <Textarea
                                id="new-note"
                                placeholder="Type your note here..."
                                value={newNote}
                                onChange={(e) => setNewNote(e.target.value)}
                            />
                            <Button onClick={handleAddNote} disabled={!newNote.trim()}>Add Note</Button>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
