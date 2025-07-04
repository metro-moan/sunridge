'use client';

import { useState, useEffect } from 'react';
import type { Category } from '@/lib/data';
import { mockCategories } from '@/lib/data';
import type { MockItem } from '@/lib/mock-item-data';
import { fetchItemsByCategory, fetchItemById } from '@/lib/mock-item-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { PlusCircle, Home, Edit, Trash2, ArrowLeft, Loader2 } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';

// --- Overview Card ---
interface AssetOverviewCardProps {
    asset: Category;
    onViewDetails: () => void;
}
export const AssetOverviewCard = ({ asset, onViewDetails }: AssetOverviewCardProps) => {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                <CardTitle className="font-headline flex items-center gap-3">
                    <asset.icon className="h-6 w-6" />
                    {asset.name}
                </CardTitle>
                <Button onClick={onViewDetails}>View Full Details</Button>
                </div>
                <CardDescription>
                View details and notes for this asset category.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                <div>
                    <h3 className="font-semibold mb-2">Notes</h3>
                    <p className="text-sm text-muted-foreground">Placeholder for category-level notes and history.</p>
                </div>
                </div>
            </CardContent>
        </Card>
    )
}

// --- List View ---
interface AssetListViewProps {
    category: Category;
    onSelectItem: (itemId: string) => void;
    onAddItem: () => void;
    onBack: () => void;
}

export const AssetListView = ({ category, onSelectItem, onAddItem, onBack }: AssetListViewProps) => {
    const [items, setItems] = useState<MockItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadItems = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const fetchedItems = await fetchItemsByCategory('assets', category.id);
                setItems(fetchedItems);
            } catch (e) {
                setError('Failed to load items. Please try again.');
                console.error(e);
            } finally {
                setIsLoading(false);
            }
        };
        loadItems();
    }, [category.id]);
    
    return (
        <div className="space-y-6">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem><BreadcrumbLink onClick={onBack} className="capitalize cursor-pointer">Assets</BreadcrumbLink></BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem><BreadcrumbPage>{category.name}</BreadcrumbPage></BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
             <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="font-headline text-2xl">{category.name}</CardTitle>
                        <CardDescription>A list of all items in this category.</CardDescription>
                    </div>
                    <Button onClick={onAddItem}><PlusCircle className="mr-2 h-4 w-4" /> Add New Item</Button>
                </CardHeader>
                <CardContent>
                {isLoading ? <Skeleton className="h-24 w-full" /> : error ? <div className="text-destructive">{error}</div> : (
                    <div className="rounded-lg border">
                        <Table>
                            <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Description</TableHead><TableHead className="text-right">Quantity</TableHead></TableRow></TableHeader>
                            <TableBody>
                                {items.length > 0 ? items.map(item => (
                                    <TableRow key={item.id} onClick={() => onSelectItem(item.id)} className="cursor-pointer">
                                        <TableCell className="font-medium hover:underline text-primary">{item.name}</TableCell>
                                        <TableCell>{item.description}</TableCell>
                                        <TableCell className="text-right">{item.quantity}</TableCell>
                                    </TableRow>
                                )) : (
                                    <TableRow><TableCell colSpan={3} className="text-center h-24">No items found in this category.</TableCell></TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                )}
                </CardContent>
            </Card>
        </div>
    )
}

// --- Detail View ---
interface AssetDetailViewProps {
    category: Category;
    itemId: string;
    onEdit: (itemId: string) => void;
    onBack: () => void;
}

export const AssetDetailView = ({ category, itemId, onEdit, onBack }: AssetDetailViewProps) => {
    const [item, setItem] = useState<MockItem | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadItem = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const fetchedItem = await fetchItemById('assets', itemId);
                if (fetchedItem) setItem(fetchedItem);
                else setError('Item not found.');
            } catch (e) {
                setError('Failed to load item details.');
                console.error(e);
            } finally {
                setIsLoading(false);
            }
        };
        loadItem();
    }, [itemId]);

    if (isLoading) return <Skeleton className="h-96 w-full" />;
    if (error) return <div className="text-destructive text-center p-8">{error}</div>;
    if (!item) return null;

    return (
        <div className="space-y-6">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem><BreadcrumbLink onClick={onBack} className="capitalize cursor-pointer">Assets</BreadcrumbLink></BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem><BreadcrumbLink onClick={onBack} className="cursor-pointer">{category.name}</BreadcrumbLink></BreadcrumbItem>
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
                             <Button variant="outline" onClick={onBack}><ArrowLeft className="mr-2 h-4 w-4" /> Back to List</Button>
                            <Button onClick={() => onEdit(item.id)}><Edit className="mr-2 h-4 w-4" /> Edit</Button>
                            <AlertDialog>
                                <AlertDialogTrigger asChild><Button variant="destructive"><Trash2 className="mr-2 h-4 w-4" />Delete</Button></AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader><AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle><AlertDialogDescription>This action cannot be undone and is simulated.</AlertDialogDescription></AlertDialogHeader>
                                    <AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={() => { alert('Item deleted (simulated)'); onBack(); }}>Delete</AlertDialogAction></AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    {/* ... item details ... */}
                </CardContent>
            </Card>
        </div>
    )
}

// --- Form View ---
interface AssetFormViewProps {
  category: Category;
  itemId: string | null;
  onSave: () => void;
  onCancel: () => void;
  isEditing: boolean;
}

export function AssetFormView({ category, itemId, onSave, onCancel, isEditing }: AssetFormViewProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [dateAcquired, setDateAcquired] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [initialData, setInitialData] = useState<Partial<MockItem> | null>(null);

  useEffect(() => {
    if (isEditing && itemId) {
      fetchItemById('assets', itemId).then(data => {
        if (data) {
            setInitialData(data);
            setName(data.name || '');
            setDescription(data.description || '');
            setQuantity(data.quantity || 1);
            setDateAcquired(data.dateAcquired ? new Date(data.dateAcquired).toISOString().split('T')[0] : '');
        }
      });
    }
  }, [isEditing, itemId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // TODO: Form validation
    console.log('Simulating form submission...');
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    onSave();
  };

  return (
    <div className="space-y-6">
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem><BreadcrumbLink onClick={onCancel} className="capitalize cursor-pointer">Assets</BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbLink onClick={onCancel} className="cursor-pointer">{category.name}</BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbPage>{isEditing ? `Edit ${initialData?.name || 'Item'}` : 'Add New Item'}</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
        <Card>
            <form onSubmit={handleSubmit}>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">{isEditing ? `Edit ${initialData?.name || 'Item'}` : 'Add New Item'}</CardTitle>
                <CardDescription>{isEditing ? 'Update the details for this item.' : `Add a new item to the "${category.name}" category.`}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2"><Label htmlFor="name">Name</Label><Input id="name" value={name} onChange={(e) => setName(e.target.value)} /></div>
                <div className="space-y-2"><Label htmlFor="description">Description</Label><Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} /></div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2"><Label htmlFor="quantity">Quantity</Label><Input id="quantity" type="number" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 0)} /></div>
                    <div className="space-y-2"><Label htmlFor="dateAcquired">Date Acquired</Label><Input id="dateAcquired" type="date" value={dateAcquired} onChange={(e) => setDateAcquired(e.target.value)} /></div>
                </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>Cancel</Button>
                <Button type="submit" disabled={isSubmitting}>{isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}{isEditing ? 'Save Changes' : 'Add Item'}</Button>
            </CardFooter>
            </form>
        </Card>
    </div>
  );
}
