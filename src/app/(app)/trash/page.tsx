
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TrashPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Trash</CardTitle>
      </CardHeader>
      <CardContent>
        <p>View and manage soft-deleted items here. This feature will be fully implemented in a later phase.</p>
      </CardContent>
    </Card>
  );
}
