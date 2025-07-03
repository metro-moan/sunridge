
'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, BarChart, FileText, Settings, LineChart } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import CustomReportBuilder from '@/components/reports/custom-report-builder';

// --- Mock Data and Types ---
// In a real app, this would come from a Firestore query and Zod schema.
type SavedReport = {
  id: string;
  reportName: string;
  description: string;
  chartType?: 'bar' | 'line';
};

const dummyReports: SavedReport[] = [
  { id: 'monthly_fuel', reportName: 'Monthly Fuel Consumption', description: 'Tracks fuel usage across all assets.', chartType: 'bar' },
  { id: 'asset_util', reportName: 'Asset Utilization', description: 'Shows the usage hours for heavy machinery.' },
  { id: 'maintenance_cost', reportName: 'Maintenance Cost Summary', description: 'Summarizes maintenance costs by asset type.', chartType: 'line' },
];


// --- Sub-Components for Main Content Area ---

const ReportsOverview = () => (
  <Card>
    <CardHeader>
      <CardTitle className="font-headline flex items-center gap-3">
        <FileText className="h-6 w-6" />
        Reports Overview
      </CardTitle>
      <CardDescription>
        Welcome to the Reports Hub. Here you can view pre-built analytics dashboards, run saved reports, or create your own custom reports.
      </CardDescription>
    </CardHeader>
    <CardContent>
      <p>Select an option from the sidebar to get started.</p>
    </CardContent>
  </Card>
);

const AnalyticsDashboard = () => (
  <Card>
    <CardHeader>
      <CardTitle className="font-headline flex items-center gap-3">
        <BarChart className="h-6 w-6" />
        Analytics Dashboard
      </CardTitle>
      <CardDescription>
        A high-level overview of key farm metrics. This section will contain charts and graphs summarizing farm performance.
      </CardDescription>
    </CardHeader>
    <CardContent>
      <div className="text-center text-muted-foreground">
          <p>Analytics components will be displayed here.</p>
      </div>
    </CardContent>
  </Card>
);

const ViewReport = ({ report }: { report: SavedReport }) => (
  <Card>
    <CardHeader>
      <CardTitle className="font-headline flex items-center gap-3">
        <LineChart className="h-6 w-6" />
        {report.reportName}
      </CardTitle>
      <CardDescription>{report.description}</CardDescription>
    </CardHeader>
    <CardContent>
        <div className="text-center text-muted-foreground">
            <p>Report data for "{report.reportName}" would be rendered here, potentially as a table or a chart ({report.chartType || 'none'}).</p>
        </div>
    </CardContent>
  </Card>
);

const RequestedReportView = ({ reportName }: { reportName: string }) => (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-3">
          <FileText className="h-6 w-6" />
          Requested Report: {reportName}
        </CardTitle>
        <CardDescription>
          This is a placeholder for a requested report from another module.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center text-muted-foreground py-8 space-y-2">
            <p className="text-lg">The report "{reportName}" is not yet available.</p>
            <p>This functionality will be implemented in a future phase of development.</p>
        </div>
      </CardContent>
    </Card>
);


const ReportsPlaceholder = () => (
    <div className="flex h-full items-center justify-center p-8 text-center text-muted-foreground">
        <p>Select an option from the sidebar to view reports or analytics.</p>
    </div>
);


// --- Main Reports Page Component ---

function ReportsPageContent() {
  const searchParams = useSearchParams();
  const reportParam = searchParams.get('report');
  
  const getInitialView = () => reportParam ? 'requestedReport' : 'overview';
  const getInitialReportName = () => {
    if (!reportParam) return null;
    return reportParam.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  }

  const [activeView, setActiveView] = useState(getInitialView);
  const [requestedReport, setRequestedReport] = useState(getInitialReportName);
  const [activeReportId, setActiveReportId] = useState<string | null>(null);
  const [savedReports, setSavedReports] = useState<SavedReport[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate fetching saved reports on component mount
  useEffect(() => {
    setIsLoading(true);
    setTimeout(() => {
      setSavedReports(dummyReports);
      setIsLoading(false);
    }, 750); // Simulate network delay
  }, []);
  
  // Effect to handle navigation changes via query params
  useEffect(() => {
    const newReportParam = searchParams.get('report');
    if (newReportParam) {
      setActiveView('requestedReport');
      setRequestedReport(newReportParam.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '));
      setActiveReportId(null); // Deselect any saved report
    }
  }, [searchParams]);

  const handleNavClick = (view: string) => {
    setActiveView(view);
    setActiveReportId(null); // Deselect any saved report
  };

  const handleReportClick = (report: SavedReport) => {
    setActiveView('viewReport');
    setActiveReportId(report.id);
  };

  const renderContent = () => {
    switch (activeView) {
      case 'overview':
        return <ReportsOverview />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'customReports':
        return <CustomReportBuilder />;
      case 'viewReport':
        const report = savedReports.find(r => r.id === activeReportId);
        return report ? <ViewReport report={report} /> : <ReportsPlaceholder />;
      case 'requestedReport':
        return requestedReport ? <RequestedReportView reportName={requestedReport} /> : <ReportsPlaceholder />;
      default:
        return <ReportsPlaceholder />;
    }
  };

  // Common class for sidebar navigation links
  const navLinkClasses = "justify-start text-left w-full px-3 py-2 text-foreground/80 hover:bg-muted hover:text-foreground transition-colors text-base font-medium";

  return (
    <div className="grid md:grid-cols-[280px_1fr] md:h-[calc(100vh-80px)] gap-6">
      {/* Sidebar */}
      <aside className="bg-card p-4 flex flex-col shadow-sm rounded-lg">
        <h2 className="text-2xl font-bold text-primary mb-6 font-headline">Reports Hub</h2>
        <nav className="flex-grow space-y-1">
          <Button variant="ghost" className={cn(navLinkClasses, activeView === 'overview' && 'bg-muted text-primary')} onClick={() => handleNavClick('overview')}>
            Overview
          </Button>
          <Button variant="ghost" className={cn(navLinkClasses, activeView === 'analytics' && 'bg-muted text-primary')} onClick={() => handleNavClick('analytics')}>
            Analytics Dashboard
          </Button>
          <Button variant="ghost" className={cn(navLinkClasses, activeView === 'customReports' && 'bg-muted text-primary')} onClick={() => handleNavClick('customReports')}>
            Custom Report Builder
          </Button>

          <div className="border-t my-4 pt-4">
            <h3 className="text-lg font-semibold text-foreground/90 mb-3 px-3">Saved Reports</h3>
            <ul className="space-y-1 text-sm">
              {isLoading ? (
                <>
                  <Skeleton className="h-8 w-full rounded-md" />
                  <Skeleton className="h-8 w-full rounded-md" />
                  <Skeleton className="h-8 w-full rounded-md" />
                </>
              ) : savedReports.length > 0 ? (
                savedReports.map(report => (
                  <li key={report.id}>
                    <Button variant="ghost" className={cn("justify-start text-left w-full h-auto px-3 py-2 text-foreground/70", activeReportId === report.id && 'bg-muted text-primary')} onClick={() => handleReportClick(report)}>
                      {report.reportName}
                    </Button>
                  </li>
                ))
              ) : (
                <li className="px-3 text-muted-foreground italic">No saved reports.</li>
              )}
            </ul>
          </div>
        </nav>

        <div className="mt-auto pt-4 border-t">
          <Button className="w-full text-base py-2 h-auto" onClick={() => handleNavClick('customReports')}>
            <Plus className="mr-2 h-5 w-5" />
            Create New Report
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="overflow-y-auto pr-4">
        {renderContent()}
      </main>
    </div>
  );
}


export default function ReportsPage() {
    return (
        <Suspense fallback={<div>Loading reports...</div>}>
            <ReportsPageContent />
        </Suspense>
    )
}
