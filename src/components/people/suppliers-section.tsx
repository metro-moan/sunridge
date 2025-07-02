
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { MultiSelect } from '../ui/multi-select';
import { Textarea } from '../ui/textarea';

// --- Mock Data ---
const mockSuppliers = [
  { id: 'sup1', supplierName: 'Seedling Solutions Inc.', contactPerson: 'Dr. Evelyn Reed', contactEmail: 'e.reed@seedlings.com', contactPhone: '555-0201', categories: ['Seeds', 'Fertilizers'], isActive: true },
  { id: 'sup2', supplierName: 'Farm Equipment Co.', contactPerson: 'Bob Vance', contactEmail: 'bob.v@farmequip.com', contactPhone: '555-0202', categories: ['Heavy Machinery', 'Parts'], isActive: true },
  { id: 'sup3', supplierName: 'Organic Fertilizers Ltd.', contactPerson: 'Samantha Green', contactEmail: 'sam.g@organicfert.com', contactPhone: '555-0203', categories: ['Fertilizers'], isActive: false },
];
type Supplier = typeof mockSuppliers[0];
const categoryOptions = [
    { value: 'Seeds', label: 'Seeds' },
    { value: 'Fertilizers', label: 'Fertilizers' },
    { value: 'Heavy Machinery', label: 'Heavy Machinery' },
    { value: 'Parts', label: 'Parts' },
    { value: 'Animal Feed', label: 'Animal Feed' },
    { value: 'Fuel', label: 'Fuel' },
];

// --- Zod Schema for Form Validation ---
const supplierFormSchema = z.object({
  supplierName: z.string().min(2, 'Supplier name is required.'),
  contactPerson: z.string().optional(),
  contactEmail: z.string().email('Invalid email address.').optional(),
  contactPhone: z.string().optional(),
  categories: z.array(z.string()).min(1, 'At least one category is required.'),
  isActive: z.boolean().default(true),
  address: z.string().optional(),
  paymentTerms: z.string().default('Net 30'),
  creditLimit: z.coerce.number().optional(),
  taxIdVatNumber: z.string().optional(),
  bankDetails: z.object({
    bankName: z.string().optional(),
    accountName: z.string().optional(),
    accountNumber: z.string().optional(),
    swiftBic: z.string().optional(),
  }).optional(),
});
type SupplierFormValues = z.infer<typeof supplierFormSchema>;

// --- Add/Edit Dialog Component ---
function SupplierDialog({ supplier, onSave, children }: { supplier?: Supplier | null; onSave: (data: SupplierFormValues) => void; children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const form = useForm<SupplierFormValues>({
    resolver: zodResolver(supplierFormSchema),
    defaultValues: supplier || {
      supplierName: '',
      contactPerson: '',
      contactEmail: '',
      contactPhone: '',
      categories: [],
      isActive: true,
      address: '',
      paymentTerms: 'Net 30',
      creditLimit: undefined,
      taxIdVatNumber: '',
      bankDetails: { bankName: '', accountName: '', accountNumber: '', swiftBic: '' },
    },
  });

  useEffect(() => {
    if (supplier) {
      form.reset(supplier);
    } else {
      form.reset({
        supplierName: '',
        contactPerson: '',
        contactEmail: '',
        contactPhone: '',
        categories: [],
        isActive: true,
        address: '',
        paymentTerms: 'Net 30',
        creditLimit: undefined,
        taxIdVatNumber: '',
        bankDetails: { bankName: '', accountName: '', accountNumber: '', swiftBic: '' },
      });
    }
  }, [supplier, form, isOpen]);

  const handleSubmit = (data: SupplierFormValues) => {
    onSave(data);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{supplier ? 'Edit Supplier' : 'Add New Supplier'}</DialogTitle>
          <DialogDescription>
            Fill in the details for the supplier record. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
             <div className="max-h-[60vh] overflow-y-auto pr-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="supplierName" render={({ field }) => <FormItem><FormLabel>Supplier Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="contactPerson" render={({ field }) => <FormItem><FormLabel>Contact Person</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="contactEmail" render={({ field }) => <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="contactPhone" render={({ field }) => <FormItem><FormLabel>Phone</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                </div>
                 <FormField control={form.control} name="categories" render={({ field }) => <FormItem><FormLabel>Supplier Categories</FormLabel><FormControl><MultiSelect options={categoryOptions} selected={field.value} onChange={field.onChange} /></FormControl><FormMessage /></FormItem>} />
                 <FormField control={form.control} name="address" render={({ field }) => <FormItem><FormLabel>Address</FormLabel><FormControl><Textarea placeholder="123 Main St..." {...field} /></FormControl><FormMessage /></FormItem>} />
                <FormField control={form.control} name="isActive" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"><div className="space-y-0.5"><FormLabel>Active Status</FormLabel></div><FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl></FormItem> )} />
                
                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>Financial Details (Optional)</AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <FormField control={form.control} name="paymentTerms" render={({ field }) => <FormItem><FormLabel>Payment Terms</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="creditLimit" render={({ field }) => <FormItem><FormLabel>Credit Limit</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="taxIdVatNumber" render={({ field }) => <FormItem><FormLabel>Tax ID / VAT</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                            </div>
                            <h4 className="font-medium text-sm pt-2">Bank Details</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField control={form.control} name="bankDetails.bankName" render={({ field }) => <FormItem><FormLabel>Bank Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="bankDetails.accountName" render={({ field }) => <FormItem><FormLabel>Account Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="bankDetails.accountNumber" render={({ field }) => <FormItem><FormLabel>Account Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="bankDetails.swiftBic" render={({ field }) => <FormItem><FormLabel>SWIFT / BIC</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
             </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button type="submit">Save Supplier</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}


// --- Main Suppliers Section Component ---
export default function SuppliersSection() {
  const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);

  const handleSaveSupplier = (data: SupplierFormValues) => {
    console.log("Saving Supplier Data:", data);
    // In a real app, you would handle creating or updating the record in your database.
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>Farm Suppliers</CardTitle>
                <CardDescription>Keep track of your suppliers and vendor relationships.</CardDescription>
            </div>
            <SupplierDialog onSave={handleSaveSupplier}>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Supplier
                </Button>
            </SupplierDialog>
        </div>
        <div className="pt-4">
            <Input placeholder="Search suppliers..." />
        </div>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg">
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
                <TableRow key={supplier.id}>
                  <TableCell className="font-medium">{supplier.supplierName}</TableCell>
                  <TableCell>{supplier.contactPerson}</TableCell>
                  <TableCell>
                    <div className="flex gap-1 flex-wrap">
                      {supplier.categories.map(cat => <Badge key={cat} variant="secondary">{cat}</Badge>)}
                    </div>
                  </TableCell>
                  <TableCell>
                     <Badge variant={supplier.isActive ? 'secondary' : 'outline'} className={supplier.isActive ? 'bg-green-100 text-green-800' : ''}>
                      {supplier.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <SupplierDialog supplier={supplier} onSave={handleSaveSupplier}>
                        <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </SupplierDialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
