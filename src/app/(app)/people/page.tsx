import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PeoplePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">People</CardTitle>
      </CardHeader>
      <CardContent>
        <p>People management content will go here.</p>
      </CardContent>
    </Card>
  );
}
