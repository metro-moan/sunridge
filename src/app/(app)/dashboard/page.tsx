// src/app/(app)/dashboard/page.tsx
'use client';

import { StatCard } from "@/components/dashboard/stat-card";
import { SmartTipCard } from "@/components/dashboard/smart-tip-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { StatCard as StatCardData } from "@/components/dashboard/stat-card";
import { Briefcase, DollarSign, Tractor, Users, UsersRound, Wrench } from "lucide-react";
import { formatDistanceToNow } from 'date-fns';
import { useAuth } from '@/hooks/use-auth';
// --- TEMPORARY: Import for seeder button ---
import { PersonnelSeederButton } from '@/components/dev/personnel-seeder-button';
// --- END TEMPORARY ---

// Mock data based on farmAggregates.ts schema
const aggregateStats: StatCardData[] = [
    { value: "3", change: "+1 since last month", icon: Briefcase, title: "Active Ventures" },
    { value: "$215,489.50", change: "-2% from last month", icon: DollarSign, title: "Inventory Value" },
    { value: "124", change: "+5 since last month", icon: Tractor, title: "Active Assets" },
    { value: "78", change: "+2 new hires", icon: Users, title: "Active Personnel" },
    { value: "45", change: "+3 this quarter", icon: UsersRound, title: "Total Customers" },
    { value: "5", change: "2 overdue", icon: Wrench, title: "Pending Maintenance" },
];

// Mock data based on ventureSummaries.ts schema
const ventureSummaries = [
    {
      id: 'ven1',
      ventureName: 'Poultry Operations',
      ventureType: 'Poultry',
      totalHarvestQuantity: 15000,
      totalProductsShipped: 14500,
      activeAssetsCount: 5,
      lastHarvestTimestamp: new Date(new Date().setDate(new Date().getDate() - 1)),
    },
    {
      id: 'ven2',
      ventureName: 'Crop Production',
      ventureType: 'Crops',
      totalHarvestQuantity: 500,
      totalProductsShipped: 480,
      activeAssetsCount: 15,
      lastHarvestTimestamp: new Date(new Date().setDate(new Date().getDate() - 3)),
    },
    {
      id: 'ven3',
      ventureName: 'Dairy Operations',
      ventureType: 'Dairy',
      totalHarvestQuantity: 30000,
      totalProductsShipped: 29500,
      activeAssetsCount: 8,
      lastHarvestTimestamp: new Date(new Date().setDate(new Date().getDate() - 0.5)),
    },
];


export default function DashboardPage() {
  const { user } = useAuth();
  
  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return "Good Morning";
    if (hours < 18) return "Good Afternoon";
    return "Good Evening";
  }

  const displayName = user?.displayName || 'User';

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">
          {getGreeting()}, {displayName}!
        </h1>
        <p className="text-muted-foreground">
          Here's a snapshot of your farm's performance and key summaries.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {aggregateStats.map((card) => (
          <StatCard key={card.title} card={card} />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-7">
        <Card className="lg:col-span-4">
            <CardHeader>
                <CardTitle className="font-headline">Venture Summaries</CardTitle>
                <CardDescription>
                    An overview of performance across your key ventures.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Venture</TableHead>
                            <TableHead className="text-right">Harvested</TableHead>
                            <TableHead className="text-right">Shipped</TableHead>
                            <TableHead className="text-right">Assets</TableHead>
                            <TableHead className="text-right">Last Harvest</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {ventureSummaries.map((summary) => (
                            <TableRow key={summary.id}>
                                <TableCell>
                                    <div className="font-medium">{summary.ventureName}</div>
                                    <div className="text-sm text-muted-foreground">{summary.ventureType}</div>
                                </TableCell>
                                <TableCell className="text-right">{summary.totalHarvestQuantity.toLocaleString()}</TableCell>
                                <TableCell className="text-right">{summary.totalProductsShipped.toLocaleString()}</TableCell>
                                <TableCell className="text-right">{summary.activeAssetsCount}</TableCell>
                                <TableCell className="text-right">{formatDistanceToNow(summary.lastHarvestTimestamp, { addSuffix: true })}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
        <div className="lg:col-span-3">
          <SmartTipCard />
        </div>
      </div>
      {/* --- TEMPORARY: Seeder button for development --- */}
      <PersonnelSeederButton />
      {/* --- END TEMPORARY --- */}
    </div>
  );
}
