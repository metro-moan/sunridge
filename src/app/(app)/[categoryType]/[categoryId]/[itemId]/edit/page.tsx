
// src/app/(app)/[categoryType]/[categoryId]/[itemId]/edit/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import { ItemForm } from '@/components/dynamic/item-form';
import type { MockItem } from '@/lib/mock-item-data';
import { fetchItemById } from '@/lib/mock-item-data';
import { mockCategories } from '@/lib/data';
import { Home } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';


/**
 * Dynamic "Edit Item" Page
 * 
 * Purpose: Provides a page to host the reusable ItemForm for editing an existing item.
 * Context: Reads `categoryType`, `categoryId`, and `itemId` from the URL, fetches
 *          the item's data, and passes it to the form for pre-population.
 */
export default function EditItemPage() {
  const params = useParams();
  const categoryType = params.categoryType as string;
  const categoryId = params.categoryId as string;
  const itemId = params.itemId as string;

  const [item, setItem] = useState<MockItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch the existing item's data to pre-populate the form.
    const loadItem = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const fetchedItem = await fetchItemById(categoryType, itemId);
        if (fetchedItem) {
          setItem(fetchedItem);
        } else {
          return notFound();
        }
      } catch (e) {
        setError('Failed to load item data for editing.');
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };

    if (categoryType && itemId) {
      loadItem();
    }
  }, [categoryType, itemId]);

  if (isLoading || !item) {
    return (
        <div className="space-y-6">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-96 w-full" />
        </div>
    );
  }

  if (error) {
    return <div className="text-destructive text-center p-8">{error}</div>;
  }
  
  const categoryName = mockCategories[categoryType.charAt(0).toUpperCase() + categoryType.slice(1) as keyof typeof mockCategories]?.find(c => c.slug === categoryId)?.name || '';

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
                <BreadcrumbItem><BreadcrumbLink asChild><Link href={`/${categoryType}/${categoryId}/${itemId}`}>{item.name}</Link></BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbPage>Edit</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
      <ItemForm
        categoryType={categoryType}
        categoryId={categoryId}
        itemId={itemId}
        initialData={item}
        categoryName={categoryName}
      />
    </div>
  );
}
