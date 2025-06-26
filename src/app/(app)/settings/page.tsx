import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Settings content will go here.</p>
      </CardContent>
    </Card>
  );
}
