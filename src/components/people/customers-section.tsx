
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';

// --- Mock Data ---
const mockCustomers = [
  { id: 'cust1', customerName: 'ABC Farm Supply', contactPerson: 'John Smith', contactEmail: 'john.s@abcfarm.com', contactPhone: '555-0101', customerType: 'Wholesale', isActive: true, billingAddress: { street: '123 Supply Rd', city: 'Farmington', stateProvince: 'State', postalCode: '12345', country: 'USA' } },
  { id: 'cust2', customerName: 'Green Valley Produce', contactPerson: 'Maria Garcia', contactEmail: 'maria.g@gvproduce.com', contactPhone: '555-0102', customerType: 'Retail', isActive: true, billingAddress: { street: '456 Valley Ave', city: 'Greenville', stateProvince: 'State', postalCode: '23456', country: 'USA' } },
  { id: 'cust3', customerName: 'Local Restaurant Group', contactPerson: 'Chen Wang', contactEmail: 'chen.w@localresto.com', contactPhone: '555-0103', customerType: 'Commercial', isActive: false, billingAddress: { street: '789 Main St', city: 'Townsville', stateProvince: 'State', postalCode: '34567', country: 'USA' } },
];
type Customer = typeof mockCustomers[0];

// --- Zod Schema for Form Validation ---
const customerFormSchema = z.object({
  customerName: z.string().min(2, 'Customer name is required.'),
  contactPerson: z.string().optional(),
  contactEmail: z.string().email('Invalid email address.').optional(),
  contactPhone: z.string().optional(),
  customerType: z.string().min(1, 'Customer type is required.'),
  isActive: z.boolean().default(true),
  paymentTerms: z.string().default('Net 30'),
  creditLimit: z.coerce.number().optional(),
  billingAddress: z.object({
    street: z.string().min(2, 'Street is required.'),
    city: z.string().min(2, 'City is required.'),
    stateProvince: z.string().min(2, 'State/Province is required.'),
    postalCode: z.string().min(2, 'Postal code is required.'),
    country: z.string().min(2, 'Country is required.'),
  }),
});
type CustomerFormValues = z.infer<typeof customerFormSchema>;


// --- Add/Edit Dialog Component ---
function CustomerDialog({ customer, onSave, children }: { customer?: Customer | null; onSave: (data: CustomerFormValues) => void; children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(customerFormSchema),
    defaultValues: customer ? {
        ...customer,
        creditLimit: customer.creditLimit ?? undefined,
    } : {
      customerName: '',
      contactPerson: '',
      contactEmail: '',
      contactPhone: '',
      customerType: '',
      isActive: true,
      paymentTerms: 'Net 30',
      creditLimit: undefined,
      billingAddress: { street: '', city: '', stateProvince: '', postalCode: '', country: '' },
    },
  });

  useEffect(() => {
    if (customer) {
      form.reset({
        ...customer,
        creditLimit: customer.creditLimit ?? undefined,
      });
    } else {
      form.reset({
        customerName: '',
        contactPerson: '',
        contactEmail: '',
        contactPhone: '',
        customerType: '',
        isActive: true,
        paymentTerms: 'Net 30',
        creditLimit: undefined,
        billingAddress: { street: '', city: '', stateProvince: '', postalCode: '', country: '' },
      });
    }
  }, [customer, form, isOpen]);

  const handleSubmit = (data: CustomerFormValues) => {
    onSave(data);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>{customer ? 'Edit Customer' : 'Add New Customer'}</DialogTitle>
          <DialogDescription>
            Fill in the details for the customer record. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <div className="max-h-[60vh] overflow-y-auto pr-4 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField control={form.control} name="customerName" render={({ field }) => <FormItem><FormLabel>Customer Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                <FormField control={form.control} name="contactPerson" render={({ field }) => <FormItem><FormLabel>Contact Person</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                <FormField control={form.control} name="contactEmail" render={({ field }) => <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>} />
                <FormField control={form.control} name="contactPhone" render={({ field }) => <FormItem><FormLabel>Phone</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <FormField control={form.control} name="customerType" render={({ field }) => <FormItem><FormLabel>Customer Type</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select type..." /></SelectTrigger></FormControl><SelectContent><SelectItem value="Wholesale">Wholesale</SelectItem><SelectItem value="Retail">Retail</SelectItem><SelectItem value="Commercial">Commercial</SelectItem></SelectContent></Select><FormMessage /></FormItem>} />
                <FormField control={form.control} name="paymentTerms" render={({ field }) => <FormItem><FormLabel>Payment Terms</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                <FormField control={form.control} name="creditLimit" render={({ field }) => <FormItem><FormLabel>Credit Limit</FormLabel><FormControl><Input type="number" {...field} /></FormControl><FormMessage /></FormItem>} />
              </div>
              
               <FormField control={form.control} name="isActive" render={({ field }) => ( <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm"><div className="space-y-0.5"><FormLabel>Active Status</FormLabel></div><FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl></FormItem> )} />

              <Separator />
              <h4 className="text-md font-semibold">Billing Address</h4>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="billingAddress.street" render={({ field }) => <FormItem><FormLabel>Street</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="billingAddress.city" render={({ field }) => <FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="billingAddress.stateProvince" render={({ field }) => <FormItem><FormLabel>State / Province</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="billingAddress.postalCode" render={({ field }) => <FormItem><FormLabel>Postal Code</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="billingAddress.country" render={({ field }) => <FormItem><FormLabel>Country</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
               </div>

              {customer && (
                <>
                  <Separator />
                  <h4 className="text-md font-semibold">Export Destinations</h4>
                  <div className="p-4 border rounded-lg bg-muted/50 text-center text-muted-foreground">
                    <p className="text-sm">Management of export destinations will be enabled here.</p>
                    <Button variant="outline" size="sm" className="mt-2" disabled>Add Destination</Button>
                  </div>
                </>
              )}
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button type="submit">Save Customer</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

// --- Main Customers Section Component ---
export default function CustomersSection() {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const handleSaveCustomer = (data: CustomerFormValues) => {
    console.log("Saving Customer Data:", data);
    // In a real app, you would handle creating or updating the record in your database.
    // For now, we'll just log it.
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>Farm Customers</CardTitle>
                <CardDescription>Manage all farm customers and client records.</CardDescription>
            </div>
            <CustomerDialog onSave={handleSaveCustomer}>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Customer
                </Button>
            </CustomerDialog>
        </div>
        <div className="pt-4">
            <Input placeholder="Search customers..." />
        </div>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Customer Name</TableHead>
                <TableHead>Contact Person</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map((customer) => (
                <TableRow key={customer.id}>
                  <TableCell className="font-medium">{customer.customerName}</TableCell>
                  <TableCell>{customer.contactPerson}</TableCell>
                  <TableCell>{customer.customerType}</TableCell>
                  <TableCell>
                    <Badge variant={customer.isActive ? 'secondary' : 'outline'} className={customer.isActive ? 'bg-green-100 text-green-800' : ''}>
                      {customer.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <CustomerDialog customer={customer} onSave={handleSaveCustomer}>
                       <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </CustomerDialog>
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
