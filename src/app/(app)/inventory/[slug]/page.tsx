// src/app/(app)/inventory/[slug]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { mockCategories } from '@/lib/data';
import type { MockItem } from '@/lib/mock-item-data';
import { fetchItemsByCategory } from '@/lib/mock-item-data';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { PlusCircle, Home } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

export default function InventoryListPage({ params }: { params: { slug: string } }) {
  const [items, setItems] = useState<MockItem[]>([]);
  const [categoryName, setCategoryName] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const categoryType = 'inventory'; // Hardcoded for inventory
  const categoryId = params.slug;

  useEffect(() => {
    const loadItems = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const categoryInfo = mockCategories.Inventory?.find((cat: any) => cat.slug === categoryId);

        if (!categoryInfo) {
          return notFound();
        }
        
        setCategoryName(categoryInfo.name);
        
        const fetchedItems = await fetchItemsByCategory(categoryType, categoryInfo.id);
        setItems(fetchedItems);
      } catch (e) {
        setError('Failed to load items. Please try again.');
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };

    if (categoryId) {
      loadItems();
    }
  }, [categoryId]);

  const renderSkeleton = () => (
    <div className="space-y-2">
      {[...Array(3)].map((_, i) => (
        <Skeleton key={i} className="h-12 w-full" />
      ))}
    </div>
  );

  if (isLoading) {
    return (
        <div className="space-y-6">
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-48 w-full" />
        </div>
    );
  }
  
  if (error) {
    return <div className="text-destructive text-center p-8">{error}</div>;
  }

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
              <Link href={`/${categoryType}`} className="capitalize">{categoryType}</Link>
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