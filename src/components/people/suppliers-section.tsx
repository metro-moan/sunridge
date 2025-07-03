
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { SupplierDialog, type SupplierFormValues } from './supplier-dialog';
import { SupplierDetailSheet } from './supplier-detail-sheet';

// --- Mock Data ---
export type Supplier = {
  id: string;
  supplierName: string;
  contactPerson?: string;
  contactEmail?: string;
  contactPhone?: string;
  categories: string[];
  isActive: boolean;
  address?: string;
  paymentTerms?: string;
  creditLimit?: number;
  taxIdVatNumber?: string;
  bankDetails?: {
    bankName?: string;
    accountName?: string;
    accountNumber?: string;
    swiftBic?: string;
  };
};

const mockSuppliers: Supplier[] = [
  { id: 'sup1', supplierName: 'Seedling Solutions Inc.', contactPerson: 'Dr. Evelyn Reed', contactEmail: 'e.reed@seedlings.com', contactPhone: '555-0201', categories: ['Seeds', 'Fertilizers'], isActive: true, taxIdVatNumber: 'VAT123', bankDetails: { bankName: 'AgriBank', accountName: 'Seedling Solutions Inc', accountNumber: '123456789' } },
  { id: 'sup2', supplierName: 'Farm Equipment Co.', contactPerson: 'Bob Vance', contactEmail: 'bob.v@farmequip.com', contactPhone: '555-0202', categories: ['Heavy Machinery', 'Parts'], isActive: true, taxIdVatNumber: 'VAT456' },
  { id: 'sup3', supplierName: 'Organic Fertilizers Ltd.', contactPerson: 'Samantha Green', contactEmail: 'sam.g@organicfert.com', contactPhone: '555-0203', categories: ['Fertilizers'], isActive: false, taxIdVatNumber: 'VAT789' },
];

// --- Main Suppliers Section Component ---
export default function SuppliersSection() {
  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);

  const handleSaveSupplier = (data: SupplierFormValues) => {
    if (selectedSupplier) {
        // Update
        const updatedRecord = { ...selectedSupplier, ...data };
        setSuppliers(suppliers.map(s => s.id === selectedSupplier.id ? updatedRecord : s));
        console.log("Updating supplier:", updatedRecord);
    } else {
        // Add new
        const newRecord = { ...data, id: `sup-${Date.now()}` };
        setSuppliers([...suppliers, newRecord]);
        console.log("Adding new supplier:", newRecord);
    }
  };

  const handleViewDetails = (supplier: Supplier) => {
    setSelectedSupplier(supplier);
    setIsSheetOpen(true);
  }

  return (
    <>
        <Card>
        <CardHeader>
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                    <CardTitle>Farm Suppliers</CardTitle>
                    <CardDescription>Keep track of your suppliers and vendor relationships.</CardDescription>
                </div>
                <Button onClick={() => { setSelectedSupplier(null); setIsAddDialogOpen(true); }} className="w-full md:w-auto">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Supplier
                </Button>
            </div>
            <div className="pt-4">
                <Input placeholder="Search suppliers..." />
            </div>
        </CardHeader>
        <CardContent>
            <div className="border rounded-lg overflow-x-auto">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Supplier Name</TableHead>
                    <TableHead>Contact Person</TableHead>
                    <TableHead>Categories</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {suppliers.map((supplier) => (
                    <TableRow key={supplier.id} onDoubleClick={() => handleViewDetails(supplier)} className="cursor-pointer">
                    <TableCell className="font-medium">{supplier.supplierName}</TableCell>
                    <TableCell>{supplier.contactPerson}</TableCell>
                    <TableCell>
                        <div className="flex gap-1 flex-wrap">
                        {supplier.categories.map(cat => <Badge key={cat} variant="secondary">{cat}</Badge>)}
                        </div>
                    </TableCell>
                    <TableCell>
                        <Badge variant={supplier.isActive ? 'secondary' : 'outline'} className={supplier.isActive ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : ''}>
                        {supplier.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => handleViewDetails(supplier)}>
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">View Details</span>
                        </Button>
                    </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </div>
        </CardContent>
        </Card>

        {/* Dialog for adding a new supplier */}
        <SupplierDialog
            open={isAddDialogOpen}
            onOpenChange={setIsAddDialogOpen}
            onSave={handleSaveSupplier}
        />

        {/* Sheet for viewing details */}
        <SupplierDetailSheet
            open={isSheetOpen}
            onOpenChange={setIsSheetOpen}
            supplier={selectedSupplier}
            onUpdate={handleSaveSupplier}
        />
    </>
  );
}
