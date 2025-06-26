import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full bg-muted/40">
      <Header />
      <Sidebar />
      <main className="min-h-screen p-6 pt-20 sm:pl-20">
        {children}
      </main>
    </div>
  );
}
