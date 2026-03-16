import { LogOut, ChefHat } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { Button } from "../ui/button";

export function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b bg-card px-4 lg:px-6">
      <div className="flex items-center gap-2">
        <ChefHat className="h-6 w-6 text-primary" />
        <span className="font-display text-lg font-bold text-foreground">
          SmartCanteen
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-muted-foreground sm:block">
          {user?.name}
        </span>

        <Button variant="ghost" size="sm" onClick={logout} className="gap-1.5">
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  );
}