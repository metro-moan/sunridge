import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { AppProvider } from "@/contexts/app-context";
import { AddNewButton } from "@/components/layout/add-new-button";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppProvider>
        <div className="w-full bg-muted/40">
        <Header />
        <Sidebar />
        <AddNewButton />
        <main className="min-h-screen p-6 pt-20 sm:pl-20">
            {children}
        </main>
        </div>
    </AppProvider>
  );
}
