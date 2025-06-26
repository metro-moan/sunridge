import { Card, CardContent } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPlaceholder() {
  return (
    <Card className="flex h-full min-h-[400px] items-center justify-center">
      <CardContent className="text-center text-muted-foreground">
        <Settings className="mx-auto h-12 w-12 mb-4" />
        <h2 className="text-xl font-semibold">Settings</h2>
        <p>Select a category from the sidebar to manage your preferences.</p>
      </CardContent>
    </Card>
  );
}
