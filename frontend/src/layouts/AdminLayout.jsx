import { SidebarProvider, SidebarTrigger } from "../components/ui/sidebar";
import { AdminSidebar } from "../components/common/AdminSidebar";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "../components/ui/button";
import { LogOut, ChefHat } from "lucide-react";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  const { user, logout } = useAuth();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AdminSidebar />

        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-card px-4">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <ChefHat className="h-5 w-5 text-primary" />
              <span className="font-display font-bold text-foreground">
                SmartCanteen
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden text-sm text-muted-foreground sm:block">
                {user?.name}
              </span>

              <Button
                variant="ghost"
                size="sm"
                onClick={logout}
                className="gap-1.5"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </header>

          <main className="flex-1 p-4 lg:p-6">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}