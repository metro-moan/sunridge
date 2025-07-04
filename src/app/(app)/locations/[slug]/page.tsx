// src/app/(app)/locations/[slug]/page.tsx
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { mockCategories } from '@/lib/data';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Home } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';

export default function LocationListPage({ params }: { params: { slug: string } }) {
  const [categoryName, setCategoryName] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const categoryType = 'locations';
  const categoryId = params.slug;

  useEffect(() => {
    setIsLoading(true);
    setError(null);
    try {
      const categoryInfo = mockCategories.Locations?.find((cat: any) => cat.slug === categoryId);

      if (!categoryInfo) {
        return notFound();
      }
      
      setCategoryName(categoryInfo.name);
    } catch (e) {
      setError('Failed to load category info.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, [categoryId]);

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
        <CardHeader>
          <CardTitle className="font-headline text-2xl">{categoryName}</CardTitle>
          <CardDescription>Details for this location category.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Dynamic content for the {categoryName} location category will go here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
