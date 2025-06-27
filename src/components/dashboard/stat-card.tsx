import type { LucideIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type StatCard = {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
};

export function StatCard({ card }: { card: StatCard }) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
        <card.icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-headline">{card.value}</div>
        <p className="text-xs text-muted-foreground">{card.change}</p>
      </CardContent>
    </Card>
  );
}
