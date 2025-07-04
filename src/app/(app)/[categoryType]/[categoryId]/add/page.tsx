
// src/app/(app)/[categoryType]/[categoryId]/add/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import Link from 'next/link';
import { ItemForm } from '@/components/dynamic/item-form';
import { mockCategories } from '@/lib/data';
import { Home, ChevronRight } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

/**
 * Dynamic "Add Item" Page
 * 
 * Purpose: Provides a page to host the reusable ItemForm for adding a new item.
 * Context: Reads `categoryType` and `categoryId` from the URL.
 */
export default function AddItemPage() {
  const params = useParams();
  const categoryType = params.categoryType as string;
  const categoryId = params.categoryId as string;
  
  const [categoryName, setCategoryName] = useState('');
  const [categoryTypeLabel, setCategoryTypeLabel] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Find the display name of the category from mock data to pass to the form.
    const categoryInfo = (mockCategories as any)[categoryType.charAt(0).toUpperCase() + categoryType.slice(1)]
        ?.find((cat: any) => cat.slug === categoryId);
    
    if (categoryInfo) {
      setCategoryName(categoryInfo.name);
      setCategoryTypeLabel(categoryType);
    } else {
        // If category info isn't found, this route is invalid.
        return notFound();
    }
    setIsLoading(false);
  }, [categoryType, categoryId]);

  if (isLoading) {
    return <Skeleton className="h-96 w-full" />;
  }

  return (
    <div className="space-y-6">
        <Breadcrumb>
            <BreadcrumbList>
                <BreadcrumbItem>
                    <BreadcrumbLink asChild><Link href="/dashboard"><Home className="h-4 w-4" /></Link></BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                     <BreadcrumbLink asChild><Link href={`/${categoryType.toLowerCase()}`} className="capitalize">{categoryTypeLabel}</Link></BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                    <BreadcrumbLink asChild><Link href={`/${categoryType}/${categoryId}`}>{categoryName}</Link></BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                 <BreadcrumbItem>
                    <BreadcrumbPage>Add New Item</BreadcrumbPage>
                </BreadcrumbItem>
            </BreadcrumbList>
        </Breadcrumb>
        <ItemForm
            categoryType={categoryType}
            categoryId={categoryId}
            categoryName={categoryName}
        />
    </div>
  );
}
