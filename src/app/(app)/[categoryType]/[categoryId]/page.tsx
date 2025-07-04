
// src/app/(app)/[categoryType]/[categoryId]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';

import { mockCategories } from '@/lib/data';
import type { MockItem } from '@/lib/mock-item-data';
import { fetchItemsByCategory } from '@/lib/mock-item-data';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { PlusCircle, Home } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

/**
 * Dynamic Item List Page
 * 
 * Purpose: Displays a list of individual items belonging to a specific category.
 * Context: Reads `categoryType` and `categoryId` from URL parameters.
 * 
 * NOTE: This page is currently dormant and will only be rendered if navigated to directly
 * or linked from another component. It uses Next.js file-based routing to get parameters.
 */
export default function DynamicListPage() {
  // --- STATE MANAGEMENT ---
  const [items, setItems] = useState<MockItem[]>([]);
  const [categoryName, setCategoryName] = useState('');
  const [categoryTypeLabel, setCategoryTypeLabel] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- ROUTING & PARAMETERS ---
  // In Next.js App Router, `useParams` hook provides access to dynamic route segments.
  // This is the equivalent of `useParams` in React Router.
  const params = useParams();
  const categoryType = params.categoryType as string;
  const categoryId = params.categoryId as string;

  // --- DATA FETCHING ---
  useEffect(() => {
    // This effect fetches the list of items when the component mounts or params change.
    const loadItems = async () => {
      setIsLoading(true);
      setError(null);

      // Validate that categoryType is one of the expected types.
      const validCategoryTypes = Object.keys(mockCategories).map(k => k.toLowerCase());
      if (!validCategoryTypes.includes(categoryType.toLowerCase())) {
        // In a real app, you might show a "Not Found" page.
        // Here we use Next.js's notFound() function.
        return notFound();
      }

      try {
        // Find the category display name and type label from our mock data.
        const categoryInfo = (mockCategories as any)[categoryType.charAt(0).toUpperCase() + categoryType.slice(1)]
            ?.find((cat: any) => cat.slug === categoryId);

        if (!categoryInfo) {
          return notFound();
        }
        
        setCategoryName(categoryInfo.name);
        setCategoryTypeLabel(categoryType);
        
        // Fetch items using the mock data service.
        const fetchedItems = await fetchItemsByCategory(categoryType, categoryInfo.id);
        setItems(fetchedItems);
      } catch (e) {
        // Handle any errors during data fetching.
        setError('Failed to load items. Please try again.');
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };

    if (categoryType && categoryId) {
      loadItems();
    }
  }, [categoryType, categoryId]);


  // --- RENDERING ---

  // Display a skeleton loader while data is being fetched.
  const renderSkeleton = () => (
    <div className="space-y-2">
      {[...Array(3)].map((_, i) => (
        <Skeleton key={i} className="h-12 w-full" />
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
       <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/dashboard"><Home className="h-4 w-4" /></Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href={`/${categoryTypeLabel.toLowerCase()}`} className="capitalize">{categoryTypeLabel}</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{categoryName}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline text-2xl">{categoryName}</CardTitle>
            <CardDescription>A list of all items in this category.</CardDescription>
          </div>
          <Button asChild>
            <Link href={`/${categoryType}/${categoryId}/add`}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add New Item
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            renderSkeleton()
          ) : error ? (
            <div className="text-destructive">{error}</div>
          ) : (
            <div className="rounded-lg border">
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Quantity</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {items.length > 0 ? (
                            items.map((item) => (
                            <TableRow key={item.id}>
                                <TableCell className="font-medium">
                                {/* Each item links to its own dynamic detail page. */}
                                <Link
                                    href={`/${categoryType}/${categoryId}/${item.id}`}
                                    className="hover:underline text-primary"
                                >
                                    {item.name}
                                </Link>
                                </TableCell>
                                <TableCell>{item.description}</TableCell>
                                <TableCell className="text-right">{item.quantity}</TableCell>
                            </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={3} className="text-center h-24">
                                No items found in this category.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
