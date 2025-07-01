
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

// Mock data structured according to the customers.ts schema
const mockCustomers = [
  {
    id: 'cust1',
    customerName: 'ABC Farm Supply',
    contactPerson: 'John Smith',
    customerType: 'Wholesale',
    isActive: true,
  },
  {
    id: 'cust2',
    customerName: 'Green Valley Produce',
    contactPerson: 'Maria Garcia',
    customerType: 'Retail',
    isActive: true,
  },
  {
    id: 'cust3',
    customerName: 'Local Restaurant Group',
    contactPerson: 'Chen Wang',
    customerType: 'Commercial',
    isActive: false,
  },
];

type Customer = typeof mockCustomers[0];

export default function CustomersPage() {
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [notes, setNotes] = useState<Record<string, string[]>>({});
  const [newNote, setNewNote] = useState('');

  const handleSelectCustomer = (customer: Customer) => {
    setSelectedCustomer(customer);
    setNewNote('');
  };

  const handleAddNote = () => {
    if (selectedCustomer && newNote.trim()) {
      const customerId = selectedCustomer.id;
      setNotes(prev => ({
        ...prev,
        [customerId]: [...(prev[customerId] || []), newNote.trim()],
      }));
      setNewNote('');
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline">Customer Database</CardTitle>
            <CardDescription>Manage your customer information and interactions.</CardDescription>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Customer
          </Button>
        </CardHeader>
        <CardContent>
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
              {mockCustomers.map((customer) => (
                <TableRow
                  key={customer.id}
                  onClick={() => handleSelectCustomer(customer)}
                  className="cursor-pointer"
                >
                  <TableCell className="font-medium">{customer.customerName}</TableCell>
                  <TableCell>{customer.contactPerson}</TableCell>
                  <TableCell>{customer.customerType}</TableCell>
                  <TableCell>
                    <Badge variant={customer.isActive ? 'secondary' : 'outline'} className={cn(customer.isActive && 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300')}>
                      {customer.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="link" size="sm" onClick={(e) => { e.stopPropagation(); handleSelectCustomer(customer); }}>View Details</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {selectedCustomer && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Notes for {selectedCustomer.customerName}</CardTitle>
            <CardDescription>Details and notes for the selected customer.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="customer-note-input">Add a new note</Label>
                <Textarea
                  id="customer-note-input"
                  placeholder={`Add a new note about ${selectedCustomer.customerName}...`}
                  rows={3}
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                />
                <Button onClick={handleAddNote} disabled={!newNote.trim()}>
                  Add Note
                </Button>
              </div>
              <div className="border rounded-lg p-3 min-h-[100px] space-y-2 bg-muted/50">
                <h4 className="font-medium text-sm">History</h4>
                {(notes[selectedCustomer.id] || []).length > 0 ? (
                  notes[selectedCustomer.id].map((note, index) => (
                    <p key={index} className="text-sm border-b pb-2 mb-2">{note}</p>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No notes yet for this customer.</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
