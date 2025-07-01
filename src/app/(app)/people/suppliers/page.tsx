
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

// Mock data structured according to the suppliers.ts schema
const mockSuppliers = [
  {
    id: 'sup1',
    supplierName: 'Seedling Solutions Inc.',
    contactPerson: 'Dr. Evelyn Reed',
    categories: ['Seeds', 'Fertilizers'],
    isActive: true,
  },
  {
    id: 'sup2',
    supplierName: 'Farm Equipment Co.',
    contactPerson: 'Bob Vance',
    categories: ['Heavy Machinery', 'Parts'],
    isActive: true,
  },
  {
    id: 'sup3',
    supplierName: 'Organic Fertilizers Ltd.',
    contactPerson: 'Samantha Green',
    categories: ['Fertilizers'],
    isActive: true,
  },
];

type Supplier = typeof mockSuppliers[0];

export default function SuppliersPage() {
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [notes, setNotes] = useState<Record<string, string[]>>({});
  const [newNote, setNewNote] = useState('');

  const handleSelectSupplier = (supplier: Supplier) => {
    setSelectedSupplier(supplier);
    setNewNote('');
  };

  const handleAddNote = () => {
    if (selectedSupplier && newNote.trim()) {
      const supplierId = selectedSupplier.id;
      setNotes(prev => ({
        ...prev,
        [supplierId]: [...(prev[supplierId] || []), newNote.trim()],
      }));
      setNewNote('');
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline">Supplier Management</CardTitle>
            <CardDescription>Keep track of your suppliers and vendor relationships.</CardDescription>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Supplier
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Supplier Name</TableHead>
                <TableHead>Contact Person</TableHead>
                <TableHead>Categories</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockSuppliers.map((supplier) => (
                <TableRow
                  key={supplier.id}
                  onClick={() => handleSelectSupplier(supplier)}
                  className="cursor-pointer"
                >
                  <TableCell className="font-medium">{supplier.supplierName}</TableCell>
                  <TableCell>{supplier.contactPerson}</TableCell>
                  <TableCell>
                    <div className="flex gap-1 flex-wrap">
                      {supplier.categories.map(cat => (
                        <Badge key={cat} variant="secondary">{cat}</Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="link" size="sm" onClick={(e) => { e.stopPropagation(); handleSelectSupplier(supplier); }}>View Details</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {selectedSupplier && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Notes for {selectedSupplier.supplierName}</CardTitle>
            <CardDescription>Details and notes for the selected supplier.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="supplier-note-input">Add a new note</Label>
                <Textarea
                  id="supplier-note-input"
                  placeholder={`Add a new note about ${selectedSupplier.supplierName}...`}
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
                {(notes[selectedSupplier.id] || []).length > 0 ? (
                  notes[selectedSupplier.id].map((note, index) => (
                    <p key={index} className="text-sm border-b pb-2 mb-2">{note}</p>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No notes yet for this supplier.</p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
