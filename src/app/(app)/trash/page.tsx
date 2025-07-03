'use client';

import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNow } from 'date-fns';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Trash2 } from 'lucide-react';

// Define the type for a trash item, including the fetched user name
type TrashItem = {
  id: string;
  displayName: string;
  originalCollection: string;
  originalDocId: string;
  deletedAt: Date;
  deletedBy: string; // User ID
  deletedByName?: string; // Fetched user name
  metadata?: {
    originalDocumentData?: any;
  };
};

// Mock data for demonstration purposes
const mockTrashItems: TrashItem[] = [
  {
    id: 'trash1',
    displayName: 'Old Tractor',
    originalCollection: 'assets',
    originalDocId: 'asset123',
    deletedAt: new Date(new Date().setDate(new Date().getDate() - 2)),
    deletedBy: 'user_abc',
    deletedByName: 'Sunridge Admin',
    metadata: {
      originalDocumentData: { assetName: 'Old Tractor', assetType: 'Heavy Machinery', id: 'asset123' },
    },
  },
  {
    id: 'trash2',
    displayName: 'Inactive Supplier Co.',
    originalCollection: 'suppliers',
    originalDocId: 'supplier456',
    deletedAt: new Date(new Date().setDate(new Date().getDate() - 5)),
    deletedBy: 'user_def',
    deletedByName: 'Jane Doe',
    metadata: {
      originalDocumentData: { supplierName: 'Inactive Supplier Co.', categories: ['Parts'], id: 'supplier456' },
    },
  },
  {
    id: 'trash3',
    displayName: 'Duplicate Personnel Record',
    originalCollection: 'personnel',
    originalDocId: 'personnel789',
    deletedAt: new Date(new Date().setDate(new Date().getDate() - 10)),
    deletedBy: 'system',
    deletedByName: 'System',
    metadata: {
      originalDocumentData: { fullName: 'Duplicate Person', id: 'personnel789' },
    },
  },
];

export default function TrashPage() {
  const [trashItems, setTrashItems] = useState<TrashItem[]>(mockTrashItems);
  const [isLoading, setIsLoading] = useState(false); // No longer loading from Firestore initially
  const { toast } = useToast();

  // The useEffect for Firestore connection has been removed.
  // The page now works with local mock data.

  const handleRestore = async (item: TrashItem) => {
    if (!item.metadata?.originalDocumentData) {
      toast({
        variant: 'destructive',
        title: 'Restore Failed',
        description: 'Original data is missing and cannot be restored.',
      });
      return;
    }
    
    // Simulate restoring by logging to console and removing from local state
    console.log('Simulating Restore...');
    console.log('Item to restore:', item.displayName);
    console.log('Original Collection:', item.originalCollection);
    console.log('Original Data:', item.metadata.originalDocumentData);
    
    setTrashItems(prevItems => prevItems.filter(i => i.id !== item.id));

    toast({
      title: 'Success (Simulated)',
      description: `"${item.displayName}" has been restored.`,
    });
  };

  const handlePermanentDelete = async (item: TrashItem) => {
    // Simulate permanent delete by logging and removing from local state
    console.log('Simulating Permanent Delete...');
    console.log('Item to delete:', item.displayName);

    setTrashItems(prevItems => prevItems.filter(i => i.id !== item.id));

    toast({
      title: 'Success (Simulated)',
      description: `"${item.displayName}" has been permanently deleted.`,
    });
  };
  
  const renderSkeleton = () => (
    <>
      {[...Array(5)].map((_, i) => (
        <TableRow key={i}>
          <TableCell><Skeleton className="h-4 w-[200px]" /></TableCell>
          <TableCell><Skeleton className="h-4 w-[150px]" /></TableCell>
          <TableCell><Skeleton className="h-4 w-[150px]" /></TableCell>
          <TableCell><Skeleton className="h-4 w-[100px]" /></TableCell>
          <TableCell className="text-right"><Skeleton className="h-8 w-[150px] ml-auto" /></TableCell>
        </TableRow>
      ))}
    </>
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Trash</CardTitle>
        <CardDescription>
          View and manage soft-deleted items. Items can be restored or permanently deleted.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item Name</TableHead>
                <TableHead>Original Collection</TableHead>
                <TableHead>Deleted At</TableHead>
                <TableHead>Deleted By</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                renderSkeleton()
              ) : trashItems.length > 0 ? (
                trashItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.displayName}</TableCell>
                    <TableCell>{item.originalCollection}</TableCell>
                    <TableCell>{formatDistanceToNow(item.deletedAt, { addSuffix: true })}</TableCell>
                    <TableCell>{item.deletedByName}</TableCell>
                    <TableCell className="text-right space-x-2">
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="outline" size="sm">Restore</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Restore Item?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This will restore "{item.displayName}" to its original location. Are you sure?
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleRestore(item)}>Restore</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button variant="destructive" size="sm">Delete Permanently</Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the item "{item.displayName}".
                                </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handlePermanentDelete(item)}>Delete</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    <div className="flex flex-col items-center justify-center text-muted-foreground">
                      <Trash2 className="h-10 w-10 mb-2" />
                      <p>The trash is empty.</p>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
