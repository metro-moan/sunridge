
'use client';

import Link from 'next/link';
import { useState } from 'react';

import { AddItemDialog } from '@/components/store/add-item-dialog';
import { RecordTransactionDialog } from '@/components/store/record-transaction-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { ArrowRight, FileText, PlusCircle, History } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';


// --- Mock Data (based on provided HTML and schemas) ---

const dashboardMetrics = {
    totalUniqueItems: 125,
    itemsBelowReorder: 8,
    todaysTransactions: 34,
};

const operationalPeriods = [
    { id: 'june-2025', name: 'June 2025 (Closed)' },
    { id: 'july-2025', name: 'July 2025 (Current)' },
    { id: 'august-2025', name: 'August 2025 (Upcoming)' },
]

const inventoryItems = [
    { id: 'item1', name: 'Flour 2kg', category: 'Food Item', qty: 150, unit: 'kg', price: 'ZWL 250.00', reorderLevel: 50, periodStartQty: 100, periodEndQty: 150 },
    { id: 'item2', name: 'Sugar 1kg', category: 'Food Item', qty: 20, unit: 'kg', price: 'ZWL 180.00', reorderLevel: 30, periodStartQty: 50, periodEndQty: 20 },
    { id: 'item3', name: 'Cooking Oil 5L', category: 'Food Item', qty: 75, unit: 'Liters', price: 'ZWL 1200.00', reorderLevel: 20, periodStartQty: 60, periodEndQty: 75 },
];

const stockTransactions = [
    { id: 'txn1', dateTime: '2025-06-29 10:30', type: 'Issued to Canteen', item: 'Cooking Oil 5L', qty: 5, value: 'ZWL 1250.00', recipient: '-', costCenter: 'Canteen', recordedBy: 'Jane Doe', period: 'July 2025' },
    { id: 'txn2', dateTime: '2025-06-28 15:00', type: 'Incoming Purchase', item: 'Bread Loaf', qty: 100, value: 'ZWL 5000.00', recipient: '-', costCenter: '-', recordedBy: 'John Smith', period: 'July 2025' },
    { id: 'txn3', dateTime: '2025-06-27 09:00', type: 'Issued on Worker Credit', item: 'Sugar 1kg', qty: 2, value: 'ZWL 500.00', recipient: 'Alice Brown', costCenter: '-', recordedBy: 'Jane Doe', period: 'July 2025' },
];

const workerCreditTransactions = [
    { id: 'wc1', date: '2025-06-27', worker: 'Alice Brown', item: 'Sugar 1kg', qty: 2, value: 'ZWL 500.00', status: 'Pending' },
    { id: 'wc2', date: '2025-06-25', worker: 'Bob White', item: 'Flour 2kg', qty: 1, value: 'ZWL 300.00', status: 'Invoiced to Payroll' },
];

const costCenters = [
    { id: 'cc1', name: 'Canteen', description: 'On-site employee cafeteria' },
    { id: 'cc2', name: 'Creche', description: 'Childcare facility for employees\' children' },
    { id: 'cc3', name: 'OVF (Main Office)', description: 'Main office supplies and general use' },
];

// --- Sub-components for Each Tab ---

const StoreDashboard = ({ onRecordTransaction, onAddItem, onViewTransactions }: { onRecordTransaction: () => void; onAddItem: () => void; onViewTransactions: () => void; }) => (
    <Card>
        <CardHeader>
            <CardTitle>Store Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card>
                    <CardHeader>
                        <CardDescription>Total Unique Items</CardDescription>
                        <CardTitle className="text-3xl">{dashboardMetrics.totalUniqueItems}</CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader>
                        <CardDescription>Items Below Reorder Level</CardDescription>
                        <CardTitle className="text-3xl text-destructive">{dashboardMetrics.itemsBelowReorder}</CardTitle>
                    </CardHeader>
                </Card>
                <Card>
                    <CardHeader>
                        <CardDescription>Today's Transactions</CardDescription>
                        <CardTitle className="text-3xl text-primary">{dashboardMetrics.todaysTransactions}</CardTitle>
                    </CardHeader>
                </Card>
            </div>
            <div>
                <h5 className="text-lg font-semibold text-foreground mb-3">Quick Actions</h5>
                <div className="flex flex-wrap gap-4">
                    <Button onClick={onRecordTransaction}>Record New Issue</Button>
                    <Button variant="secondary" onClick={onAddItem}>Add New Item</Button>
                    <Button variant="outline" onClick={onViewTransactions}>View All Transactions</Button>
                </div>
            </div>
            <div className="mt-8 pt-6 border-t border-border">
                <h5 className="text-lg font-semibold text-foreground mb-3">Related Reports</h5>
                <p className="text-muted-foreground text-sm mb-4">
                    Quickly access detailed reports generated from store data in the Reports Hub.
                </p>
                <div className="flex flex-col items-start gap-2">
                    <Link href="/reports?report=cost-center-summary" passHref>
                        <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80 font-medium">
                            <FileText className="mr-2 h-4 w-4" />
                            Cost Center Reports (Canteen, Creche, OVF)
                        </Button>
                    </Link>
                    <Link href="/reports?report=payroll-deductions" passHref>
                        <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80 font-medium">
                            <FileText className="mr-2 h-4 w-4" />
                            Worker Payroll Deductions Report
                        </Button>
                    </Link>
                     <Link href="/reports?report=free-rations-tracking" passHref>
                        <Button variant="link" className="p-0 h-auto text-primary hover:text-primary/80 font-medium">
                            <FileText className="mr-2 h-4 w-4" />
                            Free Rations Tracking Report
                        </Button>
                    </Link>
                </div>
            </div>
        </CardContent>
    </Card>
);

const InventoryMasterView = ({ onAddItem }: { onAddItem: () => void; }) => (
    <Card>
        <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle>Inventory Master List</CardTitle>
                <Button onClick={onAddItem}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Item
                </Button>
            </div>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Item Name</TableHead>
                        <TableHead>Category</TableHead>
                        <TableHead>Current Qty</TableHead>
                        <TableHead>Period Start Qty</TableHead>
                        <TableHead>Period End Qty</TableHead>
                        <TableHead>Reorder Level</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {inventoryItems.map((item) => (
                        <TableRow key={item.id}>
                            <TableCell className="font-medium">{item.name}</TableCell>
                            <TableCell>{item.category}</TableCell>
                            <TableCell className={cn(item.qty < item.reorderLevel && 'text-destructive')}>{item.qty}</TableCell>
                            <TableCell>{item.periodStartQty}</TableCell>
                            <TableCell>{item.periodEndQty}</TableCell>
                            <TableCell>{item.reorderLevel}</TableCell>
                            <TableCell className="text-right">
                                <Button variant="link" className="p-0 h-auto" onClick={() => alert(`Action: Edit item ${item.id}`)}>Edit</Button>
                                <Button variant="link" className="p-0 h-auto text-destructive ml-4" onClick={() => alert(`Action: Delete item ${item.id}`)}>Delete</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </CardContent>
    </Card>
);

const StockTransactionsView = ({ onRecordTransaction }: { onRecordTransaction: () => void; }) => (
    <Card>
        <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle>Stock Transactions Log</CardTitle>
                <Button onClick={onRecordTransaction}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Record New Transaction
                </Button>
            </div>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date/Time</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Item</TableHead>
                        <TableHead>Qty</TableHead>
                        <TableHead>Period</TableHead>
                        <TableHead>Cost Center</TableHead>
                        <TableHead>Recorded By</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {stockTransactions.map((txn) => (
                        <TableRow key={txn.id}>
                            <TableCell>{txn.dateTime}</TableCell>
                            <TableCell>{txn.type}</TableCell>
                            <TableCell className="font-medium">{txn.item}</TableCell>
                            <TableCell>{txn.qty}</TableCell>
                            <TableCell>{txn.period}</TableCell>
                            <TableCell>{txn.costCenter}</TableCell>
                            <TableCell>{txn.recordedBy}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <div className="flex justify-end mt-4">
                 <Link href="/reports?report=comprehensive-transaction-log" passHref>
                    <Button variant="link" className="text-primary hover:text-primary/80 font-medium">
                        View Comprehensive Transaction Reports
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </div>
        </CardContent>
    </Card>
);

const WorkerCreditView = () => (
    <Card>
        <CardHeader>
            <CardTitle>Worker Credit Purchases</CardTitle>
            <CardDescription>View and manage items issued to workers on credit.</CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Worker</TableHead>
                        <TableHead>Item</TableHead>
                        <TableHead>Qty</TableHead>
                        <TableHead>Credit Value</TableHead>
                        <TableHead>Deduction Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {workerCreditTransactions.map((txn) => (
                        <TableRow key={txn.id}>
                            <TableCell>{txn.date}</TableCell>
                            <TableCell className="font-medium">{txn.worker}</TableCell>
                            <TableCell>{txn.item}</TableCell>
                            <TableCell>{txn.qty}</TableCell>
                            <TableCell>{txn.value}</TableCell>
                            <TableCell>
                                <Badge variant={txn.status === 'Pending' ? 'destructive' : 'secondary'}>
                                    {txn.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="link" className="p-0 h-auto" onClick={() => alert(`Action: Mark as Invoiced for transaction ${txn.id}`)}>
                                    Mark Invoiced
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <div className="flex justify-end mt-4">
                 <Link href="/reports?report=payroll-deductions" passHref>
                    <Button variant="link" className="text-primary hover:text-primary/80 font-medium">
                        Generate Worker Payroll Deductions Report
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </div>
        </CardContent>
    </Card>
);

const CostCentersView = () => (
    <Card>
        <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle>Manage Cost Centers</CardTitle>
                <Button onClick={() => alert('Action: Open form to add a new Cost Center')}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Cost Center
                </Button>
            </div>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {costCenters.map((cc) => (
                        <TableRow key={cc.id}>
                            <TableCell className="font-medium">{cc.name}</TableCell>
                            <TableCell>{cc.description}</TableCell>
                            <TableCell className="text-right">
                                 <Button variant="link" className="p-0 h-auto" onClick={() => alert(`Action: Edit cost center ${cc.id}`)}>Edit</Button>
                                <Button variant="link" className="p-0 h-auto text-destructive ml-4" onClick={() => alert(`Action: Delete cost center ${cc.id}`)}>Delete</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
            <div className="flex justify-end mt-4">
                 <Link href="/reports?report=cost-center-distribution" passHref>
                    <Button variant="link" className="text-primary hover:text-primary/80 font-medium">
                        View Cost Center Distribution Reports
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </Link>
            </div>
        </CardContent>
    </Card>
);


// --- Main Page Component ---

export default function StorePage() {
    const [isAddItemDialogOpen, setIsAddItemDialogOpen] = useState(false);
    const [isRecordTransactionDialogOpen, setIsRecordTransactionDialogOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("dashboard");

    const handlePeriodChange = (periodId: string) => {
        const period = operationalPeriods.find(p => p.id === periodId);
        console.log(`Viewing data for Operational Period: ${period?.name}. (Data re-calculation/filtering not yet implemented, but would conceptually update tables below)`);
    };

  return (
    <>
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight">Store Management Hub</h1>
                <p className="text-muted-foreground">
                    Oversee all store operations, from inventory tracking to internal distribution and worker credit.
                </p>
            </div>

            <Card>
                <div className="px-6 py-3 flex flex-wrap items-center justify-between gap-4 border-b">
                    <div className="flex items-center gap-3">
                        <Label htmlFor="op-period-select" className="font-semibold text-sm shrink-0">
                            Operational Period:
                        </Label>
                        <Select defaultValue="july-2025" onValueChange={handlePeriodChange}>
                            <SelectTrigger id="op-period-select" className="w-[250px] h-9">
                                <SelectValue placeholder="Select a period" />
                            </SelectTrigger>
                            <SelectContent>
                                {operationalPeriods.map(period => (
                                    <SelectItem key={period.id} value={period.id}>{period.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                     <Link href="/system-definitions" passHref>
                        <Button variant="outline" size="sm">
                            <History className="mr-2 h-4 w-4" />
                            Manage Periods / Rollover
                        </Button>
                    </Link>
                </div>
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                    <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5 h-auto rounded-none bg-transparent p-0">
                        <TabsTrigger value="dashboard" className="py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:text-primary text-muted-foreground font-semibold hover:bg-muted/50">Dashboard</TabsTrigger>
                        <TabsTrigger value="inventory" className="py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:text-primary text-muted-foreground font-semibold hover:bg-muted/50">Inventory Master</TabsTrigger>
                        <TabsTrigger value="transactions" className="py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:text-primary text-muted-foreground font-semibold hover:bg-muted/50">Stock Transactions</TabsTrigger>
                        <TabsTrigger value="worker-credit" className="py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:text-primary text-muted-foreground font-semibold hover:bg-muted/50">Worker Credit</TabsTrigger>
                        <TabsTrigger value="cost-centers" className="py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:text-primary text-muted-foreground font-semibold hover:bg-muted/50">Cost Centers</TabsTrigger>
                    </TabsList>
                    <div className="p-6">
                        <TabsContent value="dashboard" className="mt-0">
                            <StoreDashboard 
                                onAddItem={() => setIsAddItemDialogOpen(true)}
                                onRecordTransaction={() => setIsRecordTransactionDialogOpen(true)}
                                onViewTransactions={() => setActiveTab('transactions')}
                            />
                        </TabsContent>
                        <TabsContent value="inventory" className="mt-0">
                            <InventoryMasterView onAddItem={() => setIsAddItemDialogOpen(true)} />
                        </TabsContent>
                        <TabsContent value="transactions" className="mt-0">
                            <StockTransactionsView onRecordTransaction={() => setIsRecordTransactionDialogOpen(true)} />
                        </TabsContent>
                        <TabsContent value="worker-credit" className="mt-0">
                            <WorkerCreditView />
                        </TabsContent>
                        <TabsContent value="cost-centers" className="mt-0">
                            <CostCentersView />
                        </TabsContent>
                    </div>
                </Tabs>
            </Card>
        </div>

        <AddItemDialog open={isAddItemDialogOpen} onOpenChange={setIsAddItemDialogOpen} />
        <RecordTransactionDialog open={isRecordTransactionDialogOpen} onOpenChange={setIsRecordTransactionDialogOpen} />
    </>
  );
}
