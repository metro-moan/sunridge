
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

// Mock data structured according to the personnel.ts schema
const mockPersonnel = [
  {
    id: 'per1',
    fullName: 'John Doe',
    personnelNumber: 'P001',
    companyPosition: 'Farm Manager',
    employmentStatus: 'Active',
    contactNumber: '555-1234',
    email: 'john.doe@sunridge.pro',
    department: 'Management',
    employmentStartDate: '2020-01-15',
    idNumber: 'ID-JD-001',
  },
  {
    id: 'per2',
    fullName: 'Jane Smith',
    personnelNumber: 'P002',
    companyPosition: 'Operations Lead',
    employmentStatus: 'Active',
    contactNumber: '555-5678',
    email: 'jane.smith@sunridge.pro',
    department: 'Operations',
    employmentStartDate: '2021-03-22',
    idNumber: 'ID-JS-002',
  },
  {
    id: 'per3',
    fullName: 'Mike Ross',
    personnelNumber: 'P003',
    companyPosition: 'Field Worker',
    employmentStatus: 'Terminated',
    contactNumber: '555-9012',
    email: 'mike.ross@example.com',
    department: 'Crop Production',
    employmentStartDate: '2022-06-01',
    idNumber: 'ID-MR-003',
  },
   {
    id: 'per4',
    fullName: 'Samantha Green',
    personnelNumber: 'P004',
    companyPosition: 'Agronomist',
    employmentStatus: 'On Leave',
    contactNumber: '555-4321',
    email: 'sam.green@sunridge.pro',
    department: 'Agronomy',
    employmentStartDate: '2019-11-10',
    idNumber: 'ID-SG-004',
  },
];

type Personnel = typeof mockPersonnel[0];

export default function PersonnelPage() {
  const [selectedPersonnel, setSelectedPersonnel] = useState<Personnel | null>(null);
  const [notes, setNotes] = useState<Record<string, string[]>>({});
  const [newNote, setNewNote] = useState('');

  const handleSelectPersonnel = (personnel: Personnel) => {
    setSelectedPersonnel(personnel);
    setNewNote('');
  };

  const handleAddNote = () => {
    if (selectedPersonnel && newNote.trim()) {
      const personnelId = selectedPersonnel.id;
      setNotes(prev => ({
        ...prev,
        [personnelId]: [...(prev[personnelId] || []), newNote.trim()],
      }));
      setNewNote('');
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'Active':
        return 'secondary';
      case 'On Leave':
        return 'outline';
      case 'Terminated':
        return 'destructive';
      default:
        return 'default';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="font-headline">Personnel Records</CardTitle>
            <CardDescription>Manage all personnel, including farm workers and system users.</CardDescription>
          </div>
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Personnel
          </Button>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Personnel #</TableHead>
                <TableHead>Position</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPersonnel.map((person) => (
                <TableRow
                  key={person.id}
                  onClick={() => handleSelectPersonnel(person)}
                  className="cursor-pointer"
                >
                  <TableCell className="font-medium flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                       <AvatarImage src={`https://placehold.co/100x100.png`} alt={person.fullName} data-ai-hint="person"/>
                       <AvatarFallback>{person.fullName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    {person.fullName}
                  </TableCell>
                  <TableCell>{person.personnelNumber}</TableCell>
                  <TableCell>{person.companyPosition}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(person.employmentStatus)} className={cn(person.employmentStatus === 'Active' && 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300')}>
                      {person.employmentStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="link" size="sm" onClick={(e) => { e.stopPropagation(); handleSelectPersonnel(person); }}>View Details</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {selectedPersonnel && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Details for {selectedPersonnel.fullName}</CardTitle>
            <CardDescription>Comprehensive information and notes for the selected personnel.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                <div className="space-y-4">
                    <h4 className="font-semibold text-lg border-b pb-2">Information</h4>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Personnel #:</span>
                            <span className="font-medium">{selectedPersonnel.personnelNumber}</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-muted-foreground">ID Number:</span>
                            <span className="font-medium">{selectedPersonnel.idNumber}</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-muted-foreground">Email:</span>
                            <span className="font-medium">{selectedPersonnel.email}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Contact #:</span>
                            <span className="font-medium">{selectedPersonnel.contactNumber}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Department:</span>
                            <span className="font-medium">{selectedPersonnel.department}</span>
                        </div>
                         <div className="flex justify-between">
                            <span className="text-muted-foreground">Start Date:</span>
                            <span className="font-medium">{selectedPersonnel.employmentStartDate}</span>
                        </div>
                    </div>
                </div>
                 <div className="space-y-4">
                    <h4 className="font-semibold text-lg border-b pb-2">Notes</h4>
                    <div className="space-y-2">
                        <Label htmlFor="personnel-note-input">Add a new note</Label>
                        <Textarea
                        id="personnel-note-input"
                        placeholder={`Add a new note about ${selectedPersonnel.fullName}...`}
                        rows={3}
                        value={newNote}
                        onChange={(e) => setNewNote(e.target.value)}
                        />
                        <Button onClick={handleAddNote} disabled={!newNote.trim()}>
                        Add Note
                        </Button>
                    </div>
                    <div className="border rounded-lg p-3 min-h-[100px] space-y-2 bg-muted/50">
                        <h5 className="font-medium text-sm">History</h5>
                        {(notes[selectedPersonnel.id] || []).length > 0 ? (
                        notes[selectedPersonnel.id].map((note, index) => (
                            <p key={index} className="text-sm border-b pb-2 mb-2">{note}</p>
                        ))
                        ) : (
                        <p className="text-sm text-muted-foreground">No notes yet for this person.</p>
                        )}
                    </div>
                </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
