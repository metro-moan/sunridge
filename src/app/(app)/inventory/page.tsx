import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function InventoryPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Inventory</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Inventory management content will go here.</p>
      </CardContent>
    </Card>
  );
}
