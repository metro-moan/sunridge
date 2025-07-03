
'use client';

import { useState, useEffect } from 'react';
import {
  collection,
  onSnapshot,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  query,
  orderBy,
} from 'firebase/firestore';
import { db, firebaseConfig } from '@/lib/firebase';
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

export default function TrashPage() {
  const [trashItems, setTrashItems] = useState<TrashItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (!firebaseConfig.appId) {
        console.error("Firebase App ID is not available.");
        setIsLoading(false);
        return;
    }

    const trashCollectionPath = `artifacts/${firebaseConfig.appId}/public/data/trash`;
    const q = query(collection(db, trashCollectionPath), orderBy('deletedAt', 'desc'));

    const unsubscribe = onSnapshot(
      q,
      async (querySnapshot) => {
        const items: TrashItem[] = [];
        const userPromises: Promise<void>[] = [];

        querySnapshot.forEach((docSnap) => {
          const data = docSnap.data();
          const item: TrashItem = {
            id: docSnap.id,
            displayName: data.displayName,
            originalCollection: data.originalCollection,
            originalDocId: data.originalDocId,
            deletedAt: data.deletedAt.toDate(),
            deletedBy: data.deletedBy,
            metadata: data.metadata,
          };

          // Fetch user name for 'deletedBy'
          if (data.deletedBy) {
            // Path structure based on previous user management implementation
            const userDocPath = `artifacts/${firebaseConfig.appId}/users/${data.deletedBy}/users/${data.deletedBy}`;
            const userDocRef = doc(db, userDocPath);
            const promise = getDoc(userDocRef).then((userSnap) => {
              if (userSnap.exists()) {
                item.deletedByName = userSnap.data().username || data.deletedBy;
              } else {
                item.deletedByName = data.deletedBy; // Fallback to ID
              }
            }).catch(err => {
              console.error(`Failed to fetch user ${data.deletedBy}`, err);
              item.deletedByName = data.deletedBy; // Fallback on error
            });
            userPromises.push(promise);
          } else {
             item.deletedByName = "System";
          }
          items.push(item);
        });

        await Promise.all(userPromises);
        setTrashItems(items);
        setIsLoading(false);
      },
      (error) => {
        console.error('Error fetching trash items:', error);
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Could not fetch trash items.',
        });
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [toast]);

  const handleRestore = async (item: TrashItem) => {
    if (!item.metadata?.originalDocumentData) {
      toast({
        variant: 'destructive',
        title: 'Restore Failed',
        description: 'Original data is missing and cannot be restored.',
      });
      return;
    }

    try {
      const originalPath = `artifacts/${firebaseConfig.appId}/public/data/${item.originalCollection}`;
      const originalDocRef = doc(db, originalPath, item.originalDocId);

      // Restore the original document
      await setDoc(originalDocRef, item.metadata.originalDocumentData);

      // Delete the entry from trash
      const trashDocRef = doc(db, `artifacts/${firebaseConfig.appId}/public/data/trash`, item.id);
      await deleteDoc(trashDocRef);

      toast({
        title: 'Success',
        description: `"${item.displayName}" has been restored.`,
      });
    } catch (error) {
      console.error('Error restoring item:', error);
      toast({
        variant: 'destructive',
        title: 'Restore Failed',
        description: 'An error occurred while restoring the item.',
      });
    }
  };

  const handlePermanentDelete = async (item: TrashItem) => {
    try {
      const trashDocRef = doc(db, `artifacts/${firebaseConfig.appId}/public/data/trash`, item.id);
      await deleteDoc(trashDocRef);

      toast({
        title: 'Success',
        description: `"${item.displayName}" has been permanently deleted.`,
      });
    } catch (error) {
      console.error('Error deleting item permanently:', error);
      toast({
        variant: 'destructive',
        title: 'Delete Failed',
        description: 'An error occurred while deleting the item.',
      });
    }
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
