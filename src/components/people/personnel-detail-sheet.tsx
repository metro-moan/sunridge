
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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Edit } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { Personnel } from './personnel-section';
import { PersonnelDialog } from './personnel-dialog';

interface PersonnelDetailSheetProps {
  personnel: Personnel | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate: (data: any) => void;
}

const DetailRow = ({ label, value }: { label: string; value?: React.ReactNode }) => (
  <div className="grid grid-cols-3 gap-4 py-2.5">
    <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
    <dd className="text-sm col-span-2">{value || 'N/A'}</dd>
  </div>
);

const getStatusBadgeVariant = (status?: string) => {
    switch (status) {
      case 'Active': return 'secondary';
      case 'On Leave': return 'outline';
      case 'Terminated': return 'destructive';
      default: return 'default';
    }
};

export function PersonnelDetailSheet({
  personnel,
  open,
  onOpenChange,
  onUpdate,
}: PersonnelDetailSheetProps) {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  if (!personnel) return null;

  return (
    <>
      <Sheet open={open} onOpenChange={onOpenChange}>
        <SheetContent className="w-full sm:max-w-xl md:max-w-2xl lg:max-w-3xl p-0">
            <div className="flex flex-col h-full">
                <SheetHeader className="p-6">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16">
                            <AvatarImage src={`https://placehold.co/100x100.png`} alt={personnel.fullName} data-ai-hint="person"/>
                            <AvatarFallback>{personnel.fullName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <SheetTitle className="text-2xl font-headline">{personnel.fullName}</SheetTitle>
                            <SheetDescription>{personnel.companyPosition} - {personnel.department}</SheetDescription>
                        </div>
                    </div>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-6">
                    <Card>
                        <CardHeader><CardTitle>Contact & Personal Information</CardTitle></CardHeader>
                        <CardContent><dl className="divide-y">
                            <DetailRow label="Email" value={personnel.email} />
                            <DetailRow label="Contact Number" value={personnel.contactNumber} />
                            <DetailRow label="Address" value={personnel.address} />
                            <DetailRow label="ID Number" value={personnel.idNumber} />
                            <DetailRow label="Date of Birth" value={personnel.dateOfBirth} />
                            <DetailRow label="Gender" value={personnel.gender} />
                        </dl></CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Employment Details</CardTitle></CardHeader>
                        <CardContent><dl className="divide-y">
                            <DetailRow label="Personnel #" value={personnel.personnelNumber} />
                            <DetailRow label="Status" value={<Badge variant={getStatusBadgeVariant(personnel.employmentStatus)} className={personnel.employmentStatus === 'Active' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' : ''}>{personnel.employmentStatus}</Badge>} />
                            <DetailRow label="Date of Hire" value={personnel.dateOfHire} />
                            <DetailRow label="Key Tag ID" value={personnel.assignedKeyTagId} />
                            <DetailRow label="Biometric ID" value={personnel.biometricID} />
                        </dl></CardContent>
                    </Card>

                     <Card>
                        <CardHeader><CardTitle>Financial Information</CardTitle></CardHeader>
                        <CardContent><dl className="divide-y">
                             <DetailRow label="Bank Name" value={personnel.bankName} />
                             <DetailRow label="Account Name" value={personnel.bankAccountName} />
                             <DetailRow label="Account Number" value={personnel.bankAccountNumber} />
                        </dl></CardContent>
                    </Card>
                </div>
                
                <SheetFooter className="p-6 border-t bg-background">
                    <SheetClose asChild><Button variant="outline">Close</Button></SheetClose>
                    <Button onClick={() => setIsEditDialogOpen(true)}>
                        <Edit className="mr-2 h-4 w-4" /> Edit Personnel
                    </Button>
                </SheetFooter>
            </div>
        </SheetContent>
      </Sheet>
      
      {/* Dialog for editing */}
      <PersonnelDialog
        open={isEditDialogOpen}
        onOpenChange={setIsEditDialogOpen}
        personnel={personnel}
        onSave={onUpdate}
      />
    </>
  );
}
