
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { db } from '@/lib/firebase';
import { collection, addDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Database } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// This tells TypeScript that __app_id is a global variable provided by the environment.
declare const __app_id: string;

// Dummy data based on src/lib/schemas/personnel.ts
const dummyPersonnel = [
  {
    personnelNumber: "P001",
    fullName: "Neo",
    email: "dembetembet@africau.edu",
    companyPosition: "Farm Manager",
    departmentId: "dept_management",
    employmentStatus: 'Active',
    contactNumber: '555-1111',
    createdAt: new Date(),
    createdBy: "seeder"
  },
  {
    personnelNumber: "P002",
    fullName: "Jane Smith",
    email: "jane.s@sunridge.pro",
    companyPosition: "Harvester",
    departmentId: "dept_crops",
    employmentStatus: 'Active',
    contactNumber: '555-2222',
    createdAt: new Date(),
    createdBy: "seeder"
  },
  {
    personnelNumber: "P003",
    fullName: "John Doe",
    email: "john.d@sunridge.pro",
    companyPosition: "Inventory Clerk",
    departmentId: "dept_stores",
    employmentStatus: 'Active',
    contactNumber: '555-3333',
    createdAt: new Date(),
    createdBy: "seeder"
  },
];

export function PersonnelSeederButton() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSeed = async () => {
    setIsLoading(true);
    const appId = typeof __app_id !== 'undefined' ? __app_id : 'default-app-id';

    try {
      const personnelCollectionPath = `artifacts/${appId}/public/data/personnel`;
      const personnelCollection = collection(db, personnelCollectionPath);
      
      const promises = dummyPersonnel.map(person => addDoc(personnelCollection, person));
      await Promise.all(promises);

      toast({
        title: "Success!",
        description: `${dummyPersonnel.length} personnel records added to Firestore.`,
      });
    } catch (error: any) {
      if (error.code === 'permission-denied') {
        console.error(
          "Firestore Permission Error Detected!",
          "\n\nACTION REQUIRED: You need to update your Firestore Security Rules in the Firebase Console to allow write access to the 'personnel' collection.",
          "\n\nGo to Firebase Console -> Firestore Database -> Rules tab.",
          "\n\nAdd or modify the following rule (TEMPORARY - for seeding only):",
          "\n\n```",
          `match /artifacts/${appId}/public/data/personnel/{documentId} {`,
          `  allow read, write: if request.auth != null;`,
          `}`,
          `\n\`\`\``,
          "\n\nEnsure you are logged in when clicking the 'Seed Personnel Data' button.",
          "\n\nFull Error Details:",
          error
        );
        toast({
          variant: "destructive",
          title: "Permission Denied",
          description: "Could not add records. Please check the browser console for instructions on how to update Firestore rules.",
        });
      } else {
        // Handle other errors
        console.error("Error seeding personnel data:", error);
        toast({
          variant: "destructive",
          title: "Seeding Failed",
          description: error.message || "Could not add personnel records. Check the console for details.",
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="mt-8 border-dashed border-destructive">
        <CardHeader>
            <CardTitle className="text-destructive flex items-center gap-2">
                <Database /> Developer Tools (Temporary)
            </CardTitle>
            <CardDescription>
                This button seeds the 'personnel' collection with sample data for testing. It should be removed after use.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Button variant="destructive" onClick={handleSeed} disabled={isLoading}>
            {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <Database className="mr-2 h-4 w-4" />
            )}
            Seed Personnel Data
            </Button>
        </CardContent>
    </Card>
  );
}
