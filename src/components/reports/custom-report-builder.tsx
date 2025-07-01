
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, X } from 'lucide-react';
import { MultiSelect } from '@/components/ui/multi-select';

// --- Types for dynamic form sections ---
type Filter = { id: number; field: string; operator: string; value: string };
type Column = { id: number; field: string; displayName: string; dataType: string };
type Sort = { id: number; field: string; direction: 'asc' | 'desc' };

// --- Mock Data (replace with fetched data in a real app) ---
const baseCollections = ['fuelTransactions', 'inventoryItems', 'assets', 'users'];
const availableFields = ['id', 'timestamp', 'assetId', 'quantity', 'usagePurpose', 'transactionType', 'fuelItemId', 'location', 'amount'];
const operators = ['==', '!=', '>', '<', '>=', '<=', 'array-contains'];
const dataTypes = ['string', 'number', 'date', 'reference', 'boolean'];
const sortDirections = [{ value: 'asc', label: 'Ascending' }, { value: 'desc', label: 'Descending' }];
const aggregationTypes = ['None', 'Sum', 'Average', 'Count'];
const chartTypes = ['No Chart', 'Bar Chart', 'Line Chart', 'Pie Chart'];
const roles = ['Admin', 'Fuel Manager', 'Fleet Operator', 'Auditor'];

// --- Helper component for section cards ---
const ReportCard = ({ title, buttonLabel, onButtonClick, children }: { title: string, buttonLabel?: string, onButtonClick?: () => void, children: React.ReactNode }) => (
    <Card>
        <CardHeader>
            <CardTitle className="flex justify-between items-center text-xl font-semibold">
                {title}
                {buttonLabel && onButtonClick && (
                    <Button type="button" size="sm" onClick={onButtonClick}>
                        <Plus className="mr-2 h-4 w-4" />
                        {buttonLabel}
                    </Button>
                )}
            </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            {children}
        </CardContent>
    </Card>
);

export default function CustomReportBuilder() {
    const [reportName, setReportName] = useState('');
    const [description, setDescription] = useState('');
    const [baseCollection, setBaseCollection] = useState('');

    const [filters, setFilters] = useState<Filter[]>([]);
    const [columns, setColumns] = useState<Column[]>([]);
    const [sortBy, setSortBy] = useState<Sort[]>([]);

    const [groupBy, setGroupBy] = useState<string[]>([]);
    const [aggregation, setAggregation] = useState({ type: '', field: '', groupByField: '' });
    const [chartType, setChartType] = useState('No Chart');
    const [sharedWithRoles, setSharedWithRoles] = useState<string[]>([]);
    const [isPublic, setIsPublic] = useState(false);
    const [metadata, setMetadata] = useState('');
    
    // --- Dynamic Row Handlers ---
    const addFilter = () => setFilters([...filters, { id: Date.now(), field: '', operator: '==', value: '' }]);
    const removeFilter = (id: number) => setFilters(filters.filter(f => f.id !== id));
    const updateFilter = (id: number, newFilter: Partial<Filter>) => {
        setFilters(filters.map(f => (f.id === id ? { ...f, ...newFilter } : f)));
    };

    const addColumn = () => setColumns([...columns, { id: Date.now(), field: '', displayName: '', dataType: 'string' }]);
    const removeColumn = (id: number) => setColumns(columns.filter(c => c.id !== id));
    const updateColumn = (id: number, newColumn: Partial<Column>) => {
        setColumns(columns.map(c => (c.id === id ? { ...c, ...newColumn } : c)));
    };

    const addSort = () => setSortBy([...sortBy, { id: Date.now(), field: '', direction: 'asc' }]);
    const removeSort = (id: number) => setSortBy(sortBy.filter(s => s.id !== id));
    const updateSort = (id: number, newSort: Partial<Sort>) => {
        setSortBy(sortBy.map(s => (s.id === id ? { ...s, ...newSort } : s)));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const reportConfig = {
            reportName, description, baseCollection, filters, columns, sortBy, groupBy,
            aggregation, chartType, sharedWithRoles, isPublic,
            metadata: metadata ? JSON.parse(metadata) : {}
        };
        console.log("Saving Report Configuration:", reportConfig);
        alert("Report Configuration captured! Check the console for the final object. (Firestore save not implemented)");
    };

    const handleCancel = () => {
        if (confirm("Are you sure? Any unsaved changes will be lost.")) {
            alert("Cancelled! (Would navigate back to Reports overview)");
            // In a real app, you'd navigate away
        }
    }

    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-3xl font-bold text-primary">Custom Report Builder</h3>
                <p className="text-foreground/80 mt-2">Create a new report by defining its parameters below.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <ReportCard title="Report Identity">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label htmlFor="reportName">Report Name</Label>
                            <Input id="reportName" placeholder="e.g., Monthly Fuel Consumption" value={reportName} onChange={e => setReportName(e.target.value)} required />
                        </div>
                        <div className="space-y-2">
                             <Label htmlFor="baseCollection">Base Data Collection</Label>
                            <Select value={baseCollection} onValueChange={setBaseCollection} required>
                                <SelectTrigger id="baseCollection"><SelectValue placeholder="Select a collection" /></SelectTrigger>
                                <SelectContent>
                                    {baseCollections.map(col => <SelectItem key={col} value={col}>{col}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                     <div className="space-y-2 mt-6">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="Optional description of the report's purpose" value={description} onChange={e => setDescription(e.target.value)} />
                    </div>
                </ReportCard>

                <ReportCard title="Data Filters" buttonLabel="Add Filter" onButtonClick={addFilter}>
                    {filters.length === 0 ? <p className="text-muted-foreground text-sm italic">No filters added yet.</p> : filters.map((filter, index) => (
                        <div key={filter.id} className="flex flex-col md:flex-row items-center gap-3 p-3 bg-muted/50 rounded-md border">
                            <Select value={filter.field} onValueChange={value => updateFilter(filter.id, { field: value })}><SelectTrigger placeholder="Select Field"><SelectValue/></SelectTrigger><SelectContent>{availableFields.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent></Select>
                            <Select value={filter.operator} onValueChange={value => updateFilter(filter.id, { operator: value })}><SelectTrigger placeholder="Operator"><SelectValue/></SelectTrigger><SelectContent>{operators.map(op => <SelectItem key={op} value={op}>{op}</SelectItem>)}</SelectContent></Select>
                            <Input placeholder="Value" value={filter.value} onChange={e => updateFilter(filter.id, { value: e.target.value })} />
                            <Button type="button" variant="ghost" size="icon" className="text-destructive" onClick={() => removeFilter(filter.id)}><X className="h-4 w-4" /></Button>
                        </div>
                    ))}
                </ReportCard>

                 <ReportCard title="Display Columns" buttonLabel="Add Column" onButtonClick={addColumn}>
                    {columns.length === 0 ? <p className="text-muted-foreground text-sm italic">No columns added yet.</p> : columns.map((col, index) => (
                        <div key={col.id} className="flex flex-col md:flex-row items-center gap-3 p-3 bg-muted/50 rounded-md border">
                            <Select value={col.field} onValueChange={value => updateColumn(col.id, { field: value })}><SelectTrigger placeholder="Field"><SelectValue /></SelectTrigger><SelectContent>{availableFields.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent></Select>
                            <Input placeholder="Display Name" value={col.displayName} onChange={e => updateColumn(col.id, { displayName: e.target.value })} />
                            <Select value={col.dataType} onValueChange={value => updateColumn(col.id, { dataType: value })}><SelectTrigger placeholder="Data Type"><SelectValue/></SelectTrigger><SelectContent>{dataTypes.map(dt => <SelectItem key={dt} value={dt}>{dt}</SelectItem>)}</SelectContent></Select>
                            <Button type="button" variant="ghost" size="icon" className="text-destructive" onClick={() => removeColumn(col.id)}><X className="h-4 w-4" /></Button>
                        </div>
                    ))}
                </ReportCard>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <ReportCard title="Sorting Order" buttonLabel="Add Sort" onButtonClick={addSort}>
                         {sortBy.length === 0 ? <p className="text-muted-foreground text-sm italic">No sorting rules defined.</p> : sortBy.map((sort, index) => (
                            <div key={sort.id} className="flex items-center gap-3 p-3 bg-muted/50 rounded-md border">
                                <Select value={sort.field} onValueChange={value => updateSort(sort.id, { field: value })}><SelectTrigger placeholder="Field"><SelectValue/></SelectTrigger><SelectContent>{availableFields.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent></Select>
                                <Select value={sort.direction} onValueChange={value => updateSort(sort.id, { direction: value as 'asc' | 'desc' })}><SelectTrigger placeholder="Direction"><SelectValue/></SelectTrigger><SelectContent>{sortDirections.map(sd => <SelectItem key={sd.value} value={sd.value}>{sd.label}</SelectItem>)}</SelectContent></Select>
                                <Button type="button" variant="ghost" size="icon" className="text-destructive" onClick={() => removeSort(sort.id)}><X className="h-4 w-4" /></Button>
                            </div>
                        ))}
                    </ReportCard>
                     <ReportCard title="Group By Fields">
                        <MultiSelect options={availableFields.map(f => ({ value: f, label: f }))} selected={groupBy} onChange={setGroupBy} placeholder="Select fields to group by..." />
                        <p className="text-muted-foreground text-sm mt-2">Select one or more fields to group results.</p>
                    </ReportCard>
                </div>
                
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <ReportCard title="Aggregation">
                        <div className="space-y-2">
                           <Label>Aggregation Type</Label>
                            <Select value={aggregation.type} onValueChange={value => setAggregation(agg => ({ ...agg, type: value === 'None' ? '' : value }))}><SelectTrigger><SelectValue placeholder="None"/></SelectTrigger><SelectContent>{aggregationTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}</SelectContent></Select>
                        </div>
                         <div className="space-y-2">
                           <Label>Field to Aggregate</Label>
                            <Select value={aggregation.field} onValueChange={value => setAggregation(agg => ({ ...agg, field: value }))} disabled={!aggregation.type || aggregation.type === 'None'}><SelectTrigger><SelectValue placeholder="Select a numeric field"/></SelectTrigger><SelectContent>{availableFields.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent></Select>
                        </div>
                         <div className="space-y-2">
                           <Label>Group By Field (for Aggregation)</Label>
                            <Select value={aggregation.groupByField} onValueChange={value => setAggregation(agg => ({ ...agg, groupByField: value }))} disabled={!aggregation.type || aggregation.type === 'None'}><SelectTrigger><SelectValue placeholder="None (Aggregate total)" /></SelectTrigger><SelectContent>{availableFields.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent></Select>
                        </div>
                    </ReportCard>
                     <ReportCard title="Chart Type">
                        <RadioGroup value={chartType} onValueChange={setChartType} className="space-y-3">
                           {chartTypes.map(type => (
                                <div key={type} className="flex items-center">
                                    <RadioGroupItem value={type} id={`chart-${type.replace(' ', '')}`} />
                                    <Label htmlFor={`chart-${type.replace(' ', '')}`} className="ml-2">{type}</Label>
                                </div>
                            ))}
                        </RadioGroup>
                    </ReportCard>
                </div>

                <ReportCard title="Sharing & Metadata">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                           <Label>Shared With Roles</Label>
                            <MultiSelect options={roles.map(r => ({ value: r, label: r }))} selected={sharedWithRoles} onChange={setSharedWithRoles} placeholder="Select roles..." />
                            <p className="text-muted-foreground text-sm mt-2">Select roles that can view this report.</p>
                        </div>
                        <div>
                             <Label>Public Access</Label>
                            <div className="flex items-center space-x-2 mt-2">
                                <Checkbox id="isPublic" checked={isPublic} onCheckedChange={(checked) => setIsPublic(!!checked)} />
                                <Label htmlFor="isPublic" className="text-sm font-normal">Make this report publicly accessible to all users.</Label>
                            </div>
                            <div className="mt-6 space-y-2">
                                <Label htmlFor="metadata">Additional Metadata (JSON)</Label>
                                <Textarea id="metadata" placeholder='{"version": "1.0"}' value={metadata} onChange={e => setMetadata(e.target.value)} rows={4} className="font-mono text-sm" />
                                <p className="text-muted-foreground text-xs">Enter valid JSON for additional unstructured data.</p>
                            </div>
                        </div>
                    </div>
                </ReportCard>

                <div className="flex justify-end gap-4">
                    <Button type="button" variant="outline" onClick={handleCancel}>Cancel</Button>
                    <Button type="submit">Save Report Configuration</Button>
                </div>
            </form>
        </div>
    )
}
