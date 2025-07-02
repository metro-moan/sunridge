
'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, UsersRound, Truck } from 'lucide-react';
import PersonnelSection from '@/components/people/personnel-section';
import CustomersSection from '@/components/people/customers-section';
import SuppliersSection from '@/components/people/suppliers-section';

function PeoplePageContent() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get('tab') || 'personnel';

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">People Management Hub</CardTitle>
          <CardDescription>A unified directory for managing farm staff, customers, and suppliers.</CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue={defaultTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="personnel">
            <Users className="mr-2 h-4 w-4" />
            Personnel
          </TabsTrigger>
          <TabsTrigger value="customers">
            <UsersRound className="mr-2 h-4 w-4" />
            Customers
          </TabsTrigger>
          <TabsTrigger value="suppliers">
            <Truck className="mr-2 h-4 w-4" />
            Suppliers
          </TabsTrigger>
        </TabsList>

        <TabsContent value="personnel" className="mt-4">
          <PersonnelSection />
        </TabsContent>
        <TabsContent value="customers" className="mt-4">
          <CustomersSection />
        </TabsContent>
        <TabsContent value="suppliers" className="mt-4">
          <SuppliersSection />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function PeoplePage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PeoplePageContent />
        </Suspense>
    )
}
