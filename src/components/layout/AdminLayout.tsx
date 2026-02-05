import { Outlet } from "react-router-dom";
import { Toaster } from "sonner";
import { Sidebar } from "./Sidebar";

export function AdminLayout() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 space-y-4 p-8 pt-6 selection:bg-primary selection:text-primary-foreground">
        <Outlet />
      </main>
      <Toaster position="top-right" />
    </div>
  );
}
