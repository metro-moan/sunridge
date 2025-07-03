
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { PersonnelDialog, type PersonnelFormValues } from './personnel-dialog';
import { PersonnelDetailSheet } from './personnel-detail-sheet';

// --- Mock Data ---
export type Personnel = {
  id: string;
  personnelNumber: string;
  fullName: string;
  companyPosition: string;
  department: string;
  employmentStatus: string;
  contactNumber?: string;
  email?: string;
  gender?: string;
  dateOfBirth?: string;
  idNumber?: string;
  address?: string;
  dateOfHire?: string;
  bankName?: string;
  bankAccountName?: string;
  bankAccountNumber?: string;
  assignedKeyTagId?: string;
  biometricID?: string;
};

const mockPersonnel: Personnel[] = [
  { id: 'per1', personnelNumber: 'P001', fullName: 'John Doe', companyPosition: 'Farm Manager', department: 'Management', employmentStatus: 'Active', contactNumber: '555-1234', email: 'john.d@sunridge.pro', idNumber: 'ID-112233', dateOfHire: '2020-01-15' },
  { id: 'per2', personnelNumber: 'P002', fullName: 'Jane Smith', companyPosition: 'Operations Lead', department: 'Operations', employmentStatus: 'Active', contactNumber: '555-5678', email: 'jane.s@sunridge.pro', idNumber: 'ID-445566', dateOfHire: '2021-06-01' },
  { id: 'per3', personnelNumber: 'P003', fullName: 'Mike Ross', companyPosition: 'Field Worker', department: 'Crop Production', employmentStatus: 'Terminated', contactNumber: '555-9012', email: 'mike.r@sunridge.pro', idNumber: 'ID-778899', dateOfHire: '2022-03-10' },
  { id: 'per4', personnelNumber: 'P004', fullName: 'Samantha Green', companyPosition: 'Agronomist', department: 'Agronomy', employmentStatus: 'On Leave', contactNumber: '555-4321', email: 'sam.g@sunridge.pro', idNumber: 'ID-101112', dateOfHire: '2019-11-20' },
];


// --- Main Personnel Section Component ---
export default function PersonnelSection() {
  const [personnelList, setPersonnelList] = useState<Personnel[]>(mockPersonnel);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [selectedPersonnel, setSelectedPersonnel] = useState<Personnel | null>(null);

  const handleSavePersonnel = (data: PersonnelFormValues) => {
    const recordToSave = { ...selectedPersonnel, ...data };
    
    if (selectedPersonnel) {
        // Update
        setPersonnelList(personnelList.map(p => p.id === selectedPersonnel.id ? recordToSave : p));
        console.log("Updating Personnel:", recordToSave);
    } else {
        // Add new
        const newRecord = { ...data, id: `per-${Date.now()}`};
        setPersonnelList([...personnelList, newRecord]);
        console.log("Adding New Personnel:", newRecord);
    }
    setSelectedPersonnel(null); // Clear selection
  };
  
  const handleViewDetails = (personnel: Personnel) => {
    setSelectedPersonnel(personnel);
    setIsSheetOpen(true);
  };
  
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'Active': return 'secondary';
      case 'On Leave': return 'outline';
      case 'Terminated': return 'destructive';
      default: return 'default';
    }
  };


  return (
    <>
        <Card>
        <CardHeader>
            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                <div>
                    <CardTitle>Farm Personnel</CardTitle>
                    <CardDescription>Manage all staff, including farm workers and system users.</CardDescription>
                </div>
                <Button onClick={() => { setSelectedPersonnel(null); setIsAddDialogOpen(true); }} className="w-full md:w-auto">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Personnel
                </Button>
            </div>
            <div className="pt-4">
                <Input placeholder="Search personnel..." />
            </div>
        </CardHeader>
        <CardContent>
            <div className="border rounded-lg overflow-x-auto">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Personnel #</TableHead>
                    <TableHead>Position</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {personnelList.map((person) => (
                    <TableRow key={person.id} onDoubleClick={() => handleViewDetails(person)} className="cursor-pointer">
                    <TableCell className="font-medium flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                        <AvatarImage src={`https://placehold.co/100x100.png`} alt={person.fullName} data-ai-hint="person"/>
                        <AvatarFallback>{person.fullName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        {person.fullName}
                    </TableCell>
                    <TableCell>{person.personnelNumber}</TableCell>
                    <TableCell>{person.companyPosition}</TableCell>
                    <TableCell>{person.department}</TableCell>
                    <TableCell>
                        <Badge variant={getStatusBadgeVariant(person.employmentStatus)} className={person.employmentStatus === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : ''}>
                        {person.employmentStatus}
                        </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => handleViewDetails(person)}>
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

        {/* Dialog for adding a new person */}
        <PersonnelDialog
            open={isAddDialogOpen}
            onOpenChange={setIsAddDialogOpen}
            onSave={handleSavePersonnel}
        />

        {/* Sheet for viewing/editing details */}
        <PersonnelDetailSheet
            open={isSheetOpen}
            onOpenChange={setIsSheetOpen}
            personnel={selectedPersonnel}
            onUpdate={handleSavePersonnel}
        />
    </>
  );
}
