
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Edit, PlusCircle, Trash2 } from 'lucide-react';

import type { Customer, ExportDestination } from './customers-section';
import { CustomerDialog } from './customer-dialog';
import { ExportDestinationDialog } from './export-destination-dialog';

interface CustomerDetailSheetProps {
  customer: Customer | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdateCustomer: (data: any) => void;
  onUpdateDestinations: (destinations: ExportDestination[]) => void;
}

const DetailRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
  <div className="grid grid-cols-3 gap-2 py-2">
    <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
    <dd className="text-sm col-span-2">{value}</dd>
  </div>
);

export function CustomerDetailSheet({
  customer,
  open,
  onOpenChange,
  onUpdateCustomer,
  onUpdateDestinations,
}: CustomerDetailSheetProps) {
  const [isCustomerDialogOpen, setIsCustomerDialogOpen] = useState(false);
  const [isDestinationDialogOpen, setIsDestinationDialogOpen] = useState(false);
  const [editingDestination, setEditingDestination] = useState<ExportDestination | null>(null);
  
  if (!customer) return null;

  const handleSaveDestination = (data: Omit<ExportDestination, 'id'>) => {
    let updatedDestinations;
    if (editingDestination) {
      // Update existing destination
      updatedDestinations = customer.exportDestinations.map((dest) =>
        dest.id === editingDestination.id ? { ...dest, ...data } : dest
      );
    } else {
      // Add new destination
      const newDestination = { ...data, id: `dest-${Date.now()}` };
      updatedDestinations = [...customer.exportDestinations, newDestination];
    }
    onUpdateDestinations(updatedDestinations);
  };

  const handleDeleteDestination = (destinationId: string) => {
    const updatedDestinations = customer.exportDestinations.filter(
      (dest) => dest.id !== destinationId
    );
    onUpdateDestinations(updatedDestinations);
  };

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl p-0">
          <div className="flex flex-col h-full">
            <SheetHeader className="p-6">
              <SheetTitle className="text-2xl font-headline">{customer.customerName}</SheetTitle>
              <SheetDescription>
                Detailed information for this customer. To make changes, click the Edit button.
              </SheetDescription>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-6">
              {/* Customer Details Section */}
              <Card>
                <CardHeader>
                  <CardTitle>Customer Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <dl className="divide-y">
                    <DetailRow label="Contact Person" value={customer.contactPerson || 'N/A'} />
                    <DetailRow label="Email" value={customer.contactEmail || 'N/A'} />
                    <DetailRow label="Phone" value={customer.contactPhone || 'N/A'} />
                    <DetailRow label="Customer Type" value={<Badge variant="secondary">{customer.customerType}</Badge>} />
                    <DetailRow label="Payment Terms" value={customer.paymentTerms || 'N/A'} />
                    <DetailRow label="Credit Limit" value={customer.creditLimit ? `$${customer.creditLimit.toLocaleString()}` : 'N/A'} />
                    <DetailRow label="Status" value={<Badge variant={customer.isActive ? 'secondary' : 'outline'}>{customer.isActive ? 'Active' : 'Inactive'}</Badge>} />
                  </dl>
                </CardContent>
              </Card>

              {/* Billing Address Section */}
              <Card>
                <CardHeader><CardTitle>Billing Address</CardTitle></CardHeader>
                <CardContent>
                    <address className="not-italic text-sm">
                        {customer.billingAddress.street}<br/>
                        {customer.billingAddress.city}, {customer.billingAddress.stateProvince} {customer.billingAddress.postalCode}<br/>
                        {customer.billingAddress.country}
                    </address>
                </CardContent>
              </Card>

              {/* Export Destinations Section */}
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>Export Destinations</CardTitle>
                    <Button size="sm" onClick={() => { setEditingDestination(null); setIsDestinationDialogOpen(true); }}>
                      <PlusCircle className="mr-2 h-4 w-4" /> Add Destination
                    </Button>
                  </div>
                   <CardDescription>Manage specific delivery locations for this customer.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border rounded-lg">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Address</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {customer.exportDestinations.length > 0 ? (
                            customer.exportDestinations.map((dest) => (
                            <TableRow key={dest.id}>
                                <TableCell className="font-medium">{dest.destinationName}</TableCell>
                                <TableCell>{dest.fullAddressOrDetails}</TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="icon" onClick={() => { setEditingDestination(dest); setIsDestinationDialogOpen(true); }}>
                                        <Edit className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDeleteDestination(dest.id)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={3} className="text-center text-muted-foreground">
                                    No export destinations added yet.
                                </TableCell>
                            </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </div>

            <SheetFooter className="p-6 border-t bg-background">
              <SheetClose asChild>
                <Button variant="outline">Close</Button>
              </SheetClose>
              <Button onClick={() => setIsCustomerDialogOpen(true)}>
                <Edit className="mr-2 h-4 w-4" /> Edit Customer
              </Button>
            </SheetFooter>
          </div>
        </SheetContent>
      </Sheet>

      {/* Dialog for editing the main customer record */}
      <CustomerDialog
        open={isCustomerDialogOpen}
        onOpenChange={setIsCustomerDialogOpen}
        customer={customer}
        onSave={onUpdateCustomer}
      />

      {/* Dialog for adding/editing an export destination */}
       <ExportDestinationDialog
        open={isDestinationDialogOpen}
        onOpenChange={setIsDestinationDialogOpen}
        destination={editingDestination}
        onSave={handleSaveDestination}
      />
    </>
  );
}
