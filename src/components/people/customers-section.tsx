
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { CustomerDialog, type CustomerFormValues } from './customer-dialog';
import { CustomerDetailSheet } from './customer-detail-sheet';

// --- Mock Data ---
export type ExportDestination = {
  id: string;
  destinationName: string;
  fullAddressOrDetails: string;
  contactPerson?: string;
  contactPhone?: string;
  notes?: string;
  isActive: boolean;
};

export type Customer = {
  id: string;
  customerName: string;
  contactPerson?: string;
  contactEmail?: string;
  contactPhone?: string;
  customerType: string;
  isActive: boolean;
  paymentTerms?: string;
  creditLimit?: number;
  billingAddress: {
    street: string;
    city: string;
    stateProvince: string;
    postalCode: string;
    country: string;
  };
  exportDestinations: ExportDestination[];
};

const mockCustomers: Customer[] = [
  { id: 'cust1', customerName: 'ABC Farm Supply', contactPerson: 'John Smith', contactEmail: 'john.s@abcfarm.com', contactPhone: '555-0101', customerType: 'Wholesale', isActive: true, paymentTerms: 'Net 30', creditLimit: 5000, billingAddress: { street: '123 Supply Rd', city: 'Farmington', stateProvince: 'State', postalCode: '12345', country: 'USA' }, exportDestinations: [
      { id: 'dest1', destinationName: 'Main Warehouse', fullAddressOrDetails: '456 Industrial Pkwy, Farmington', isActive: true },
      { id: 'dest2', destinationName: 'Retail Outlet', fullAddressOrDetails: '789 Market St, Greenville', isActive: true },
  ]},
  { id: 'cust2', customerName: 'Green Valley Produce', contactPerson: 'Maria Garcia', contactEmail: 'maria.g@gvproduce.com', contactPhone: '555-0102', customerType: 'Retail', isActive: true, billingAddress: { street: '456 Valley Ave', city: 'Greenville', stateProvince: 'State', postalCode: '23456', country: 'USA' }, exportDestinations: [] },
  { id: 'cust3', customerName: 'Local Restaurant Group', contactPerson: 'Chen Wang', contactEmail: 'chen.w@localresto.com', contactPhone: '555-0103', customerType: 'Commercial', isActive: false, billingAddress: { street: '789 Main St', city: 'Townsville', stateProvince: 'State', postalCode: '34567', country: 'USA' }, exportDestinations: [] },
];

// --- Main Customers Section Component ---
export default function CustomersSection() {
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const handleSaveCustomer = (data: CustomerFormValues) => {
    if (selectedCustomer) {
      // Update existing customer
      const updatedCustomer = { ...selectedCustomer, ...data };
      setCustomers(customers.map(c => c.id === selectedCustomer.id ? updatedCustomer : c));
      setSelectedCustomer(updatedCustomer); // Keep sheet updated
      console.log("Updating Customer:", updatedCustomer);
    } else {
      // Add new customer
      const newCustomer = {
        id: `cust-${Date.now()}`,
        ...data,
        exportDestinations: [],
      };
      setCustomers([...customers, newCustomer]);
      console.log("Adding New Customer:", newCustomer);
    }
  };

  const handleViewDetails = (customer: Customer) => {
    setSelectedCustomer(customer);
    setIsSheetOpen(true);
  };
  
  const handleUpdateDestinations = (destinations: ExportDestination[]) => {
    if (selectedCustomer) {
      const updatedCustomer = { ...selectedCustomer, exportDestinations: destinations };
      setCustomers(customers.map(c => c.id === selectedCustomer.id ? updatedCustomer : c));
      setSelectedCustomer(updatedCustomer);
      console.log("Updated destinations for", selectedCustomer.customerName);
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
              <div>
                  <CardTitle>Farm Customers</CardTitle>
                  <CardDescription>Manage all farm customers and client records.</CardDescription>
              </div>
              <Button onClick={() => { setSelectedCustomer(null); setIsAddDialogOpen(true); }} className="w-full md:w-auto">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add New Customer
              </Button>
          </div>
          <div className="pt-4">
              <Input placeholder="Search customers..." />
          </div>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg overflow-x-auto">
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
                  <TableRow key={customer.id} onDoubleClick={() => handleViewDetails(customer)} className="cursor-pointer">
                    <TableCell className="font-medium">{customer.customerName}</TableCell>
                    <TableCell>{customer.contactPerson}</TableCell>
                    <TableCell>{customer.customerType}</TableCell>
                    <TableCell>
                      <Badge variant={customer.isActive ? 'secondary' : 'outline'} className={customer.isActive ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : ''}>
                        {customer.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => handleViewDetails(customer)}>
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
      
      {/* Dialog for adding a new customer */}
      <CustomerDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onSave={handleSaveCustomer}
      />

      {/* Sheet for viewing customer details */}
      <CustomerDetailSheet
        customer={selectedCustomer}
        open={isSheetOpen}
        onOpenChange={setIsSheetOpen}
        onUpdateCustomer={handleSaveCustomer}
        onUpdateDestinations={handleUpdateDestinations}
      />
    </>
  );
}
