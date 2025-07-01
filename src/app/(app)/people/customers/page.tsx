
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const mockCustomers = [
  "ABC Farm Supply",
  "Green Valley Produce",
  "Local Restaurant Group",
];

export default function CustomersPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Customer Database</CardTitle>
        <CardDescription>Manage your customer information and interactions.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">[Placeholder for customer list, add/edit forms, search functionality]</p>
        <ul className="list-disc pl-5 space-y-1">
          {mockCustomers.map((customer, index) => (
            <li key={index}>{customer}</li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
