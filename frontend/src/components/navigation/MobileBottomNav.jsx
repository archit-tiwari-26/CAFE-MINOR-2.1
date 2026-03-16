import { UtensilsCrossed, Ticket, History } from "lucide-react";
import { useLocation, Link } from "react-router-dom";

const items = [
  { label: "Menu", path: "/student", icon: UtensilsCrossed },
  { label: "My Token", path: "/student/token", icon: Ticket },
  { label: "History", path: "/student/history", icon: History },
];

export function MobileBottomNav() {
  const location = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t bg-card/95 backdrop-blur-md safe-area-inset-bottom">
      <div className="flex items-center justify-around py-2">
        {items.map((item) => {
          const isActive =
            item.path === "/student"
              ? location.pathname === "/student"
              : location.pathname.startsWith(item.path);

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`mobile-nav-item px-4 py-1 ${isActive ? "active" : ""}`}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}