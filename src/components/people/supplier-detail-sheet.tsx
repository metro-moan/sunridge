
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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Edit } from 'lucide-react';
import type { Supplier } from './suppliers-section';
import { SupplierDialog } from './supplier-dialog';

interface SupplierDetailSheetProps {
  supplier: Supplier | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate: (data: any) => void;
}

const DetailRow = ({ label, value }: { label: string; value?: React.ReactNode }) => (
  <div className="grid grid-cols-3 gap-2 py-2">
    <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
    <dd className="text-sm col-span-2">{value || 'N/A'}</dd>
  </div>
);

export function SupplierDetailSheet({
  supplier,
  open,
  onOpenChange,
  onUpdate,
}: SupplierDetailSheetProps) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  if (!supplier) return null;

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl p-0">
          <div className="flex flex-col h-full">
            <SheetHeader className="p-6">
              <SheetTitle className="text-2xl font-headline">{supplier.supplierName}</SheetTitle>
              <SheetDescription>
                Detailed information for this supplier. To make changes, click the Edit button.
              </SheetDescription>
            </SheetHeader>

            <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-6">
              <Card>
                <CardHeader><CardTitle>Supplier Information</CardTitle></CardHeader>
                <CardContent><dl className="divide-y">
                  <DetailRow label="Contact Person" value={supplier.contactPerson} />
                  <DetailRow label="Email" value={supplier.contactEmail} />
                  <DetailRow label="Phone" value={supplier.contactPhone} />
                  <DetailRow label="Address" value={supplier.address} />
                   <DetailRow label="Categories" value={
                        <div className="flex flex-wrap gap-1">
                            {supplier.categories.map(cat => <Badge key={cat} variant="secondary">{cat}</Badge>)}
                        </div>
                   } />
                  <DetailRow label="Status" value={<Badge variant={supplier.isActive ? 'secondary' : 'outline'}>{supplier.isActive ? 'Active' : 'Inactive'}</Badge>} />
                </dl></CardContent>
              </Card>

              <Card>
                <CardHeader><CardTitle>Financial Details</CardTitle></CardHeader>
                <CardContent><dl className="divide-y">
                  <DetailRow label="Payment Terms" value={supplier.paymentTerms} />
                  <DetailRow label="Credit Limit" value={supplier.creditLimit ? `$${supplier.creditLimit.toLocaleString()}`: 'N/A'} />
                  <DetailRow label="Tax ID / VAT" value={supplier.taxIdVatNumber} />
                </dl></CardContent>
              </Card>

              {supplier.bankDetails && (
                <Card>
                  <CardHeader><CardTitle>Bank Details</CardTitle></CardHeader>
                  <CardContent><dl className="divide-y">
                    <DetailRow label="Bank Name" value={supplier.bankDetails.bankName} />
                    <DetailRow label="Account Name" value={supplier.bankDetails.accountName} />
                    <DetailRow label="Account Number" value={supplier.bankDetails.accountNumber} />
                    <DetailRow label="SWIFT / BIC" value={supplier.bankDetails.swiftBic} />
                  </dl></CardContent>
                </Card>
              )}
            </div>

            <SheetFooter className="p-6 border-t bg-background">
              <SheetClose asChild><Button variant="outline">Close</Button></SheetClose>
              <Button onClick={() => setIsEditDialogOpen(true)}>
                <Edit className="mr-2 h-4 w-4" /> Edit Supplier
              </Button>
            </SheetFooter>
          </div>
        </SheetContent>
      </Sheet>

      <SupplierDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        supplier={supplier}
        onSave={onUpdate}
      />
    </>
  );
}
