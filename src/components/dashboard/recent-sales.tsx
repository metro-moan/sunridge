import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { recentSales } from "@/lib/data";

export function RecentSales() {
  return (
    <Card className="col-span-1 lg:col-span-2">
      <CardHeader>
        <CardTitle className="font-headline">Recent Sales</CardTitle>
        <CardDescription>
          You made {recentSales.length} sales this month.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-8">
          {recentSales.map((sale) => (
            <div className="flex items-center" key={sale.id}>
              <Avatar className="h-9 w-9">
                <AvatarImage src={`https://placehold.co/100x100.png`} alt="Avatar" data-ai-hint="person"/>
                <AvatarFallback>
                  {sale.name.charAt(0)}
                  {sale.name.split(" ")[1]
                    ? sale.name.split(" ")[1].charAt(0)
                    : ""}
                </AvatarFallback>
              </Avatar>
              <div className="ml-4 space-y-1">
                <p className="text-sm font-medium leading-none">{sale.name}</p>
                <p className="text-sm text-muted-foreground">{sale.email}</p>
              </div>
              <div className="ml-auto font-medium">{sale.amount}</div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
