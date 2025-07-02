
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

// --- Mock Data ---
const mockPersonnel = [
  { id: 'per1', personnelNumber: 'P001', fullName: 'John Doe', companyPosition: 'Farm Manager', department: 'Management', employmentStatus: 'Active', contactNumber: '555-1234', email: 'john.d@sunridge.pro' },
  { id: 'per2', personnelNumber: 'P002', fullName: 'Jane Smith', companyPosition: 'Operations Lead', department: 'Operations', employmentStatus: 'Active', contactNumber: '555-5678', email: 'jane.s@sunridge.pro' },
  { id: 'per3', personnelNumber: 'P003', fullName: 'Mike Ross', companyPosition: 'Field Worker', department: 'Crop Production', employmentStatus: 'Terminated', contactNumber: '555-9012', email: 'mike.r@sunridge.pro' },
  { id: 'per4', personnelNumber: 'P004', fullName: 'Samantha Green', companyPosition: 'Agronomist', department: 'Agronomy', employmentStatus: 'On Leave', contactNumber: '555-4321', email: 'sam.g@sunridge.pro' },
];
type Personnel = typeof mockPersonnel[0];

// --- Zod Schema for Form Validation ---
const personnelFormSchema = z.object({
  personnelNumber: z.string().min(2, 'Personnel number is required.'),
  fullName: z.string().min(2, 'Full name is required.'),
  companyPosition: z.string().min(2, 'Position is required.'),
  department: z.string().min(2, 'Department is required.'),
  employmentStatus: z.string().min(1, 'Status is required.'),
  contactNumber: z.string().optional(),
  email: z.string().email('Invalid email address.').optional(),
  // Optional Fields
  gender: z.string().optional(),
  dateOfBirth: z.string().optional(),
  idNumber: z.string().optional(),
  address: z.string().optional(),
  dateOfHire: z.string().optional(),
});
type PersonnelFormValues = z.infer<typeof personnelFormSchema>;


// --- Add/Edit Dialog Component ---
function PersonnelDialog({ personnel, onSave, children }: { personnel?: Personnel | null; onSave: (data: PersonnelFormValues) => void; children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const form = useForm<PersonnelFormValues>({
    resolver: zodResolver(personnelFormSchema),
    defaultValues: personnel || {
      personnelNumber: '',
      fullName: '',
      companyPosition: '',
      department: '',
      employmentStatus: 'Active',
    },
  });

  useEffect(() => {
    if (personnel) {
      form.reset(personnel);
    } else {
      form.reset({
        personnelNumber: `P${Math.floor(1000 + Math.random() * 9000)}`,
        fullName: '',
        companyPosition: '',
        department: '',
        employmentStatus: 'Active',
      });
    }
  }, [personnel, form, isOpen]);

  const handleSubmit = (data: PersonnelFormValues) => {
    onSave(data);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{personnel ? 'Edit Personnel' : 'Add New Personnel'}</DialogTitle>
          <DialogDescription>
            Fill in the details for the personnel record. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
            <div className="max-h-[60vh] overflow-y-auto pr-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="personnelNumber" render={({ field }) => <FormItem><FormLabel>Personnel #</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="fullName" render={({ field }) => <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="companyPosition" render={({ field }) => <FormItem><FormLabel>Position</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="department" render={({ field }) => <FormItem><FormLabel>Department / Team</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField control={form.control} name="email" render={({ field }) => <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" {...field} /></FormControl><FormMessage /></FormItem>} />
                    <FormField control={form.control} name="contactNumber" render={({ field }) => <FormItem><FormLabel>Contact Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                </div>
                 <FormField control={form.control} name="employmentStatus" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Employment Status</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl><SelectTrigger><SelectValue placeholder="Select a status" /></SelectTrigger></FormControl>
                        <SelectContent>
                            <SelectItem value="Active">Active</SelectItem>
                            <SelectItem value="On Leave">On Leave</SelectItem>
                            <SelectItem value="Terminated">Terminated</SelectItem>
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )} />

                <Accordion type="single" collapsible className="w-full">
                    <AccordionItem value="item-1">
                        <AccordionTrigger>Advanced Details (Optional)</AccordionTrigger>
                        <AccordionContent className="space-y-4 pt-4">
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField control={form.control} name="idNumber" render={({ field }) => <FormItem><FormLabel>ID Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="gender" render={({ field }) => <FormItem><FormLabel>Gender</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="dateOfBirth" render={({ field }) => <FormItem><FormLabel>Date of Birth</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>} />
                                <FormField control={form.control} name="dateOfHire" render={({ field }) => <FormItem><FormLabel>Date of Hire</FormLabel><FormControl><Input type="date" {...field} /></FormControl><FormMessage /></FormItem>} />
                             </div>
                             <FormField control={form.control} name="address" render={({ field }) => <FormItem><FormLabel>Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>} />
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
              <Button type="submit">Save Personnel</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

// --- Main Personnel Section Component ---
export default function PersonnelSection() {
  const [personnelList, setPersonnelList] = useState<Personnel[]>(mockPersonnel);

  const handleSavePersonnel = (data: PersonnelFormValues) => {
    console.log("Saving Personnel Data:", data);
    // In a real app, you would handle creating or updating the record in your database.
    // For now, we'll just log it.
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
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle>Farm Personnel</CardTitle>
                <CardDescription>Manage all staff, including farm workers and system users.</CardDescription>
            </div>
            <PersonnelDialog onSave={handleSavePersonnel}>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Personnel
                </Button>
            </PersonnelDialog>
        </div>
        <div className="pt-4">
            <Input placeholder="Search personnel..." />
        </div>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg">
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
                <TableRow key={person.id}>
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
                     <Badge variant={getStatusBadgeVariant(person.employmentStatus)} className={person.employmentStatus === 'Active' ? 'bg-green-100 text-green-800' : ''}>
                      {person.employmentStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <PersonnelDialog personnel={person} onSave={handleSavePersonnel}>
                        <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </PersonnelDialog>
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
