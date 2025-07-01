
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const mockSuppliers = [
  "Seedling Solutions Inc.",
  "Farm Equipment Co.",
  "Organic Fertilizers Ltd.",
];

export default function SuppliersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Supplier Management</CardTitle>
        <CardDescription>Keep track of your suppliers and vendor relationships.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">[Placeholder for supplier list, vendor details, contract tracking]</p>
        <ul className="list-disc pl-5 space-y-1">
          {mockSuppliers.map((supplier, index) => (
            <li key={index}>{supplier}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
